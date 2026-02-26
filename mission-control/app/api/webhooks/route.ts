import { NextRequest, NextResponse } from 'next/server';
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

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as Inbound;
  const channel = body.channel || 'unknown';
  const customerId = body.customerId || 'anonymous';
  const customerName = body.customerName || null;
  const message = body.message || '';
  const language = body.language || 'auto';

  let conversation: any = null;

  if (!isConfiguredSupabase()) {
    const store = await readMockStore();
    conversation = store.conversations.find((c) => c.channel === channel && c.external_id === customerId) || null;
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
    }

    store.messages.push({
      id: crypto.randomUUID(),
      conversation_id: conversation.id,
      sender_type: 'customer',
      content: message,
      created_at: new Date().toISOString(),
    });

    await writeMockStore(store);
  } else {
    const convRes: any = await toAsync(
      supabase
        .from('conversations')
        .select('*')
        .eq('channel', channel)
        .eq('external_id', customerId)
        .order('created_at', { ascending: false }),
    );

    conversation = Array.isArray(convRes?.data) ? convRes.data[0] : null;

    if (!conversation) {
      const created: any = await toAsync(
        supabase
          .from('conversations')
          .insert({ channel, external_id: customerId, customer_name: customerName, language })
          .select('*'),
      );
      conversation = created?.data?.[0] || null;
    }

    if (conversation?.id) {
      await toAsync(
        supabase.from('messages').insert({
          conversation_id: conversation.id,
          sender_type: 'customer',
          content: message,
        }),
      );
    }
  }

  const aiRes = await fetch(new URL('/api/generate-response', req.url), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, language, customerName }),
  }).then((r) => r.json());

  const reply = aiRes?.response || 'Thanks for your message.';

  if (!isConfiguredSupabase()) {
    const store = await readMockStore();
    store.messages.push({
      id: crypto.randomUUID(),
      conversation_id: conversation.id,
      sender_type: 'assistant',
      content: reply,
      created_at: new Date().toISOString(),
    });
    await writeMockStore(store);
  } else if (conversation?.id) {
    await toAsync(
      supabase.from('messages').insert({
        conversation_id: conversation.id,
        sender_type: 'assistant',
        content: reply,
      }),
    );
  }

  return NextResponse.json({
    ok: true,
    conversation_id: conversation?.id || null,
    reply,
  });
}
