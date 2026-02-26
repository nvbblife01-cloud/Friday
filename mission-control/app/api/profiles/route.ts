import { NextResponse } from 'next/server';
import { createClient } from '@/src/lib/supabase';
import { isConfiguredSupabase, toAsync } from '@/src/lib/supabaseHelpers';
import { mockStore } from '@/src/lib/mockStore';

const supabase = createClient();

export async function GET() {
  if (!isConfiguredSupabase()) {
    return NextResponse.json({ ok: true, profiles: mockStore.profiles });
  }

  const res: any = await toAsync(supabase.from('profiles').select('*').order('created_at', { ascending: false }));
  return NextResponse.json({ ok: true, profiles: res?.data || [] });
}
