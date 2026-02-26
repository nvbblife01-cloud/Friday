import { NextResponse } from 'next/server';
import { createClient } from '@/src/lib/supabase';
import { toAsync } from '@/src/lib/supabaseHelpers';

const supabase = createClient();

export async function GET() {
  const res: any = await toAsync(supabase.from('profiles').select('*').order('created_at', { ascending: false }));
  return NextResponse.json({ ok: true, profiles: res?.data || [] });
}
