import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/src/lib/supabase';
import { isConfiguredSupabase, toAsync } from '@/src/lib/supabaseHelpers';
import { readMockStore, writeMockStore } from '@/src/lib/mockStoreFile';

const supabase = createClient();

export async function GET(req: NextRequest) {
  const conversationId = req.nextUrl.searchParams.get('conversationId');
  if (!conversationId) return NextResponse.json({ ok: false, error: 'conversationId required' }, { status: 400 });

  if (!isConfiguredSupabase()) {
    const store = await readMockStore();
    const messages = store.messages.filter((m) => m.conversation_id === conversationId);
    return NextResponse.json({ ok: true, messages });
  }

  const res: any = await toAsync(
    supabase
      .from('messages')
      .select('*')
      .eq('conversation_id', conversationId)
      .order('created_at', { ascending: true }),
  );
  return NextResponse.json({ ok: true, messages: res?.data || [] });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  if (!body.conversation_id || !body.content) {
    return NextResponse.json({ ok: false, error: 'conversation_id and content required' }, { status: 400 });
  }

  const payload = {
    conversation_id: body.conversation_id,
    sender_type: body.sender_type || 'agent',
    content: body.content,
  };

  if (!isConfiguredSupabase()) {
    const store = await readMockStore();
    const message = { id: crypto.randomUUID(), created_at: new Date().toISOString(), ...payload };
    store.messages.push(message);
    await writeMockStore(store);
    return NextResponse.json({ ok: true, message });
  }

  const res: any = await toAsync(supabase.from('messages').insert(payload).select('*'));
  return NextResponse.json({ ok: true, message: res?.data?.[0] || payload });
}
