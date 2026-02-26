import { NextRequest, NextResponse } from 'next/server';
import { createHmac, timingSafeEqual } from 'crypto';
import { createClient } from '@/src/lib/supabase';
import { isConfiguredSupabase, toAsync } from '@/src/lib/supabaseHelpers';
import { readMockStore, writeMockStore } from '@/src/lib/mockStoreFile';

const supabase = createClient();

type Inbound = {
  channel?: string;
  customerId?: string;
  customerName?: string;
  message?: string;
  language?: 'th' | 'en' | 'auto';
};

type LineWebhookBody = {
  events?: Array<{
    type: string;
    replyToken?: string;
    source?: { userId?: string; groupId?: string; roomId?: string };
    message?: { type: string; text?: string };
  }>;
};

function detectLanguage(text: string): 'th' | 'en' | 'auto' {
  if (!text) return 'auto';
  return /[\u0E00-\u0E7F]/.test(text) ? 'th' : 'en';
}

function safeEqualBase64(a: string, b: string) {
  const aa = Buffer.from(a || '', 'utf8');
  const bb = Buffer.from(b || '', 'utf8');
  if (aa.length !== bb.length) return false;
  return timingSafeEqual(aa, bb);
}

function verifyLineSignature(rawBody: string, signature: string, channelSecret: string) {
  if (!signature || !channelSecret) return false;
  const digest = createHmac('sha256', channelSecret).update(rawBody).digest('base64');
  return safeEqualBase64(digest, signature);
}

async function getOrCreateConversation(channel: string, customerId: string, customerName: string | null, language: string) {
  if (!isConfiguredSupabase()) {
    const store = await readMockStore();
    let conversation = store.conversations.find((c) => c.channel === channel && c.external_id === customerId) || null;

    if (!conversation) {
      conversation = {
        id: crypto.randomUUID(),
        channel,
        external_id: customerId,
        customer_name: customerName || undefined,
        language,
        created_at: new Date().toISOString(),
      };
      store.conversations.unshift(conversation);
      await writeMockStore(store);
    }

    return conversation;
  }

  const convRes: any = await toAsync(
    supabase
      .from('conversations')
      .select('*')
      .eq('channel', channel)
      .eq('external_id', customerId)
      .order('created_at', { ascending: false }),
  );

  let conversation = Array.isArray(convRes?.data) ? convRes.data[0] : null;
  if (!conversation) {
    const created: any = await toAsync(
      supabase
        .from('conversations')
        .insert({ channel, external_id: customerId, customer_name: customerName, language })
        .select('*'),
    );
    conversation = created?.data?.[0] || null;
  }

  return conversation;
}

async function saveMessage(conversationId: string, senderType: string, content: string) {
  if (!conversationId || !content) return;

  if (!isConfiguredSupabase()) {
    const store = await readMockStore();
    store.messages.push({
      id: crypto.randomUUID(),
      conversation_id: conversationId,
      sender_type: senderType,
      content,
      created_at: new Date().toISOString(),
    });
    await writeMockStore(store);
    return;
  }

  await toAsync(
    supabase.from('messages').insert({
      conversation_id: conversationId,
      sender_type: senderType,
      content,
    }),
  );
}

async function generateReply(req: NextRequest, message: string, language: 'th' | 'en' | 'auto', customerName: string | null) {
  const aiRes = await fetch(new URL('/api/generate-response', req.url), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, language, customerName }),
  }).then((r) => r.json());

  return aiRes?.response || 'Thanks for your message.';
}

async function replyToLine(replyToken: string, text: string) {
  const lineToken = process.env.LINE_CHANNEL_ACCESS_TOKEN;
  if (!lineToken || !replyToken || !text) return { ok: false, skipped: true };

  const res = await fetch('https://api.line.me/v2/bot/message/reply', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${lineToken}`,
    },
    body: JSON.stringify({
      replyToken,
      messages: [{ type: 'text', text }],
    }),
  });

  if (!res.ok) {
    const error = await res.text();
    return { ok: false, error };
  }

  return { ok: true };
}

async function handleGenericInbound(req: NextRequest, body: Inbound) {
  const channel = body.channel || 'unknown';
  const customerId = body.customerId || 'anonymous';
  const customerName = body.customerName || null;
  const message = body.message || '';
  const language = body.language || detectLanguage(message);

  const conversation = await getOrCreateConversation(channel, customerId, customerName, language);
  await saveMessage(conversation?.id, 'customer', message);
  const reply = await generateReply(req, message, language, customerName);
  await saveMessage(conversation?.id, 'assistant', reply);

  return NextResponse.json({ ok: true, conversation_id: conversation?.id || null, reply });
}

async function handleLineWebhook(req: NextRequest, rawBody: string, body: LineWebhookBody) {
  const signature = req.headers.get('x-line-signature') || '';
  const channelSecret = process.env.LINE_CHANNEL_SECRET || '';

  if (!verifyLineSignature(rawBody, signature, channelSecret)) {
    return NextResponse.json({ ok: false, error: 'Invalid LINE signature' }, { status: 401 });
  }

  const events = body.events || [];
  const results: any[] = [];

  for (const event of events) {
    if (event.type !== 'message' || event.message?.type !== 'text') continue;

    const text = event.message.text || '';
    const customerId = event.source?.userId || event.source?.groupId || event.source?.roomId || 'line-unknown';
    const customerName = null;
    const language = detectLanguage(text);

    const conversation = await getOrCreateConversation('line', customerId, customerName, language);
    await saveMessage(conversation?.id, 'customer', text);

    const reply = await generateReply(req, text, language, customerName);
    await saveMessage(conversation?.id, 'assistant', reply);

    const replyResult = await replyToLine(event.replyToken || '', reply);

    results.push({
      conversation_id: conversation?.id || null,
      customer_id: customerId,
      reply,
      line_reply: replyResult,
    });
  }

  return NextResponse.json({ ok: true, provider: 'line', processed: results.length, results });
}

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const isLine = Boolean(req.headers.get('x-line-signature'));

  if (isLine) {
    const parsed = (JSON.parse(rawBody || '{}') || {}) as LineWebhookBody;
    return handleLineWebhook(req, rawBody, parsed);
  }

  const parsed = (JSON.parse(rawBody || '{}') || {}) as Inbound;
  return handleGenericInbound(req, parsed);
}
