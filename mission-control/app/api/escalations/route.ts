import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/src/lib/supabase';
import { isConfiguredSupabase, toAsync } from '@/src/lib/supabaseHelpers';
import { readMockStore, writeMockStore } from '@/src/lib/mockStoreFile';

const supabase = createClient();

export async function GET() {
  if (!isConfiguredSupabase()) {
    const store = await readMockStore();
    return NextResponse.json({ ok: true, tickets: store.escalations });
  }

  const res: any = await toAsync(supabase.from('escalations').select('*').order('created_at', { ascending: false }));
  return NextResponse.json({ ok: true, tickets: res?.data || [] });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const payload = {
    reason: body.reason || 'Unspecified escalation',
    reason_category: body.reason_category || 'uncertain_response',
    status: body.status || 'open',
    priority: body.priority || 'medium',
  };

  if (!isConfiguredSupabase()) {
    const store = await readMockStore();
    const ticket = { id: crypto.randomUUID(), created_at: new Date().toISOString(), ...payload };
    store.escalations.push(ticket);
    await writeMockStore(store);
    return NextResponse.json({ ok: true, ticket });
  }

  const res: any = await toAsync(supabase.from('escalations').insert(payload).select('*'));
  return NextResponse.json({ ok: true, ticket: res?.data?.[0] || payload });
}

export async function PATCH(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  if (!body.id) return NextResponse.json({ ok: false, error: 'id required' }, { status: 400 });

  const patch: Record<string, unknown> = {};
  for (const key of ['status', 'priority', 'reason', 'assigned_to', 'resolution_note']) {
    if (body[key]) patch[key] = body[key];
  }

  if (!isConfiguredSupabase()) {
    const store = await readMockStore();
    const idx = store.escalations.findIndex((e) => e.id === body.id);
    if (idx >= 0) store.escalations[idx] = { ...store.escalations[idx], ...patch } as any;
    await writeMockStore(store);
    return NextResponse.json({ ok: true, ticket: idx >= 0 ? store.escalations[idx] : null });
  }

  const res: any = await toAsync(supabase.from('escalations').update(patch).eq('id', body.id).select('*'));
  return NextResponse.json({ ok: true, ticket: res?.data?.[0] || null });
}
