import { NextResponse } from 'next/server';
import { createClient } from '@/src/lib/supabase';
import { isConfiguredSupabase, toAsync } from '@/src/lib/supabaseHelpers';
import { readMockStore } from '@/src/lib/mockStoreFile';

const supabase = createClient();

export async function GET() {
  if (!isConfiguredSupabase()) {
    const store = await readMockStore();
    return NextResponse.json({ ok: true, profiles: store.profiles });
  }

  const res: any = await toAsync(supabase.from('profiles').select('*').order('created_at', { ascending: false }));
  return NextResponse.json({ ok: true, profiles: res?.data || [] });
}
