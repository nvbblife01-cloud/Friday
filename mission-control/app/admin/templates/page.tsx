import { mockTemplates } from '@/src/lib/mockData';

export default function TemplatesPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Reply Templates</h1>
      <div className="grid gap-4">
        {mockTemplates.map((t) => (
          <div key={t.id} className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <div className="flex items-center justify-between">
              <p className="font-medium">{t.name}</p>
              <span className="rounded bg-zinc-800 px-2 py-1 text-xs text-zinc-300">{t.language.toUpperCase()}</span>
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

