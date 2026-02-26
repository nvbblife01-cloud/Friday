import { mockEscalations } from '@/src/lib/mockData';

export default function EscalationsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Escalations</h1>
      <div className="grid gap-4">
        {mockEscalations.map((e) => (
          <div key={e.id} className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <div className="flex items-center justify-between">
              <p className="font-medium">{e.reason}</p>
              <span className="rounded bg-red-500/20 px-2 py-1 text-xs text-red-300">{e.priority}</span>
            </div>
            <p className="mt-1 text-sm text-zinc-400">Category: {e.reason_category}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

