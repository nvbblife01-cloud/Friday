import { NextResponse } from 'next/server';
import { createClient } from '@/src/lib/supabase';
import { isConfiguredSupabase, toAsync } from '@/src/lib/supabaseHelpers';
import { readMockStore } from '@/src/lib/mockStoreFile';

const supabase = createClient();

export async function GET() {
  if (!isConfiguredSupabase()) {
    const store = await readMockStore();
    return NextResponse.json({ ok: true, conversations: store.conversations });
  }

  const res: any = await toAsync(
    supabase.from('conversations').select('*').order('created_at', { ascending: false }),
  );
  return NextResponse.json({ ok: true, conversations: res?.data || [] });
}
