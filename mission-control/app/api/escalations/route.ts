import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/src/lib/supabase';
import { toAsync } from '@/src/lib/supabaseHelpers';

const supabase = createClient();

export async function GET() {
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

  const res: any = await toAsync(supabase.from('escalations').update(patch).eq('id', body.id).select('*'));
  return NextResponse.json({ ok: true, ticket: res?.data?.[0] || null });
}
