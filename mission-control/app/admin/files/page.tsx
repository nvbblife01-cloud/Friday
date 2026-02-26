"use client";

import { useMemo, useState } from 'react';
import { FileImage, FileText, Search, Trash2, Upload } from 'lucide-react';
import { mockFiles } from '@/src/lib/mockData';

const fmt = (bytes: number) => `${(bytes / 1024 / 1024).toFixed(2)} MB`;

export default function FilesPage() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return mockFiles.filter((f) => `${f.original_name} ${f.category}`.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">File Library</h1>
          <p className="text-zinc-400">Upload files AI can use while generating responses</p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-green-500 px-4 py-2 font-medium text-black hover:bg-green-400">
          <Upload size={16} /> Mock Upload
        </button>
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
              <button className="text-zinc-500 hover:text-red-400"><Trash2 size={16} /></button>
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

