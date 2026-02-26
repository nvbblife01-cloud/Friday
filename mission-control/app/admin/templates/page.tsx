"use client";

import { useEffect, useMemo, useState } from 'react';
import { createClient } from '@/src/lib/supabase';
import { mockTemplates } from '@/src/lib/mockData';
import { toAsync } from '@/src/lib/supabaseHelpers';
import type { ReplyTemplate } from '@/src/types';

type TemplateForm = { name: string; category: string; content: string; content_th: string; language: ReplyTemplate['language'] };
const blank: TemplateForm = { name: '', category: 'general', content: '', content_th: '', language: 'both' };

export default function TemplatesPage() {
  const supabase = useMemo(() => createClient(), []);
  const [items, setItems] = useState<ReplyTemplate[]>(mockTemplates);
  const [form, setForm] = useState(blank);

  useEffect(() => {
    (async () => {
      const res: any = await toAsync(supabase.from('reply_templates').select('*').order('created_at'));
      if (res?.data?.length) setItems(res.data as ReplyTemplate[]);
    })();
  }, [supabase]);

  const addTemplate = async () => {
    if (!form.name || !form.content) return;
    const payload = { ...form, is_active: true, usage_count: 0 };
    const res: any = await toAsync(supabase.from('reply_templates').insert(payload).select('*'));
    if (res?.data?.[0]) setItems((p) => [...p, res.data[0]]);
    else setItems((p) => [...p, { id: crypto.randomUUID(), ...payload } as ReplyTemplate]);
    setForm(blank);
  };

  const deleteTemplate = async (id: string) => {
    await toAsync(supabase.from('reply_templates').delete().eq('id', id));
    setItems((p) => p.filter((x) => x.id !== id));
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Reply Templates</h1>

      <div className="grid gap-2 rounded-xl border border-zinc-800 bg-zinc-900 p-4 md:grid-cols-2">
        <input className="rounded border border-zinc-700 bg-zinc-950 px-3 py-2" placeholder="Template name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
        <input className="rounded border border-zinc-700 bg-zinc-950 px-3 py-2" placeholder="Category" value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} />
        <textarea className="rounded border border-zinc-700 bg-zinc-950 px-3 py-2" placeholder="English content" value={form.content} onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))} />
        <textarea className="rounded border border-zinc-700 bg-zinc-950 px-3 py-2" placeholder="Thai content" value={form.content_th} onChange={(e) => setForm((f) => ({ ...f, content_th: e.target.value }))} />
        <select className="rounded border border-zinc-700 bg-zinc-950 px-3 py-2" value={form.language} onChange={(e) => setForm((f) => ({ ...f, language: e.target.value as ReplyTemplate['language'] }))}>
          <option value="both">Both</option><option value="th">TH</option><option value="en">EN</option>
        </select>
        <button onClick={addTemplate} className="rounded-lg bg-green-500 px-4 py-2 font-medium text-black hover:bg-green-400">Add Template</button>
      </div>

      <div className="grid gap-4">
        {items.map((t) => (
          <div key={t.id} className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <div className="flex items-center justify-between">
              <p className="font-medium">{t.name}</p>
              <div className="flex items-center gap-3">
                <span className="rounded bg-zinc-800 px-2 py-1 text-xs text-zinc-300">{t.language.toUpperCase()}</span>
                <button onClick={() => deleteTemplate(t.id)} className="text-xs text-red-400">Delete</button>
              </div>
            </div>
            <p className="mt-2 text-sm text-zinc-300">{t.content}</p>
            {t.content_th && <p className="mt-1 text-sm text-zinc-400">{t.content_th}</p>}
            <p className="mt-2 text-xs text-zinc-500">Used {t.usage_count} times</p>
          </div>
        ))}
      </div>
    </div>
  );
}
