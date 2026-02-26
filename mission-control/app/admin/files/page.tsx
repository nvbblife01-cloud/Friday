"use client";

import { useEffect, useMemo, useState } from 'react';
import { FileImage, FileText, Search, Trash2, Upload } from 'lucide-react';
import { mockFiles } from '@/src/lib/mockData';
import { createClient } from '@/src/lib/supabase';
import { toAsync } from '@/src/lib/supabaseHelpers';
import type { FileLibrary } from '@/src/types';

const fmt = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(2)} MB`;

export default function FilesPage() {
  const supabase = useMemo(() => createClient(), []);
  const [query, setQuery] = useState('');
  const [files, setFiles] = useState<FileLibrary[]>(mockFiles);
  const [category, setCategory] = useState('general');

  useEffect(() => {
    (async () => {
      const res: any = await toAsync(supabase.from('file_library').select('*').order('created_at'));
      if (res?.data?.length) setFiles(res.data as FileLibrary[]);
    })();
  }, [supabase]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return files.filter((f) => `${f.original_name} ${f.category}`.toLowerCase().includes(q));
  }, [query, files]);

  const onUpload: React.ChangeEventHandler<HTMLInputElement> = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const path = `files/${Date.now()}-${file.name}`;
    await toAsync(supabase.storage.from('files').upload(path, file));
    const publicUrl = (await toAsync(supabase.storage.from('files').getPublicUrl(path) as any))?.data?.publicUrl;

    const payload = {
      filename: file.name,
      original_name: file.name,
      file_type: file.name.split('.').pop() || 'file',
      file_size: file.size,
      mime_type: file.type,
      storage_path: path,
      public_url: publicUrl,
      category,
      usage_count: 0,
      is_active: true,
    };

    const res: any = await toAsync(supabase.from('file_library').insert(payload).select('*'));
    if (res?.data?.[0]) setFiles((prev) => [res.data[0], ...prev]);
    else setFiles((prev) => [{ id: crypto.randomUUID(), created_at: new Date().toISOString(), ...payload } as FileLibrary, ...prev]);

    e.target.value = '';
  };

  const onDelete = async (f: FileLibrary) => {
    await toAsync(supabase.from('file_library').delete().eq('id', f.id));
    await toAsync(supabase.storage.from('files').remove([f.storage_path]));
    setFiles((prev) => prev.filter((x) => x.id !== f.id));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">File Library</h1>
          <p className="text-zinc-400">Upload files AI can use while generating responses</p>
        </div>
        <div className="flex items-center gap-2">
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="rounded border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm">
            <option value="general">general</option><option value="pricing">pricing</option><option value="schedule">schedule</option><option value="promotions">promotions</option>
          </select>
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-green-500 px-4 py-2 font-medium text-black hover:bg-green-400">
            <Upload size={16} /> Upload
            <input type="file" className="hidden" onChange={onUpload} />
          </label>
        </div>
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
        <input
          className="w-full rounded-lg border border-zinc-800 bg-zinc-900 py-2 pl-10 pr-3 text-white outline-none"
          placeholder="Search files by name or category"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((f) => (
          <div key={f.id} className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <div className="flex items-start justify-between">
              <div className="inline-flex rounded-lg bg-zinc-800 p-2">
                {f.file_type === 'pdf' ? <FileText size={18} /> : <FileImage size={18} />}
              </div>
              <button onClick={() => onDelete(f)} className="text-zinc-500 hover:text-red-400"><Trash2 size={16} /></button>
            </div>
            <p className="mt-3 font-medium">{f.original_name}</p>
            <p className="text-xs text-zinc-400">{fmt(f.file_size)} • {f.mime_type}</p>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="rounded bg-zinc-800 px-2 py-1 text-zinc-300">{f.category}</span>
              <span className="text-zinc-400">Used {f.usage_count}x</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
