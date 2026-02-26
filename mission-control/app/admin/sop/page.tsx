import { mockSopRules } from '@/src/lib/mockData';

export default function SopPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">SOP Rules</h1>
      {mockSopRules.map((rule) => (
        <div key={rule.id} className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
          <p className="font-medium">{rule.title}</p>
          <p className="text-sm text-zinc-400">{rule.content}</p>
        </div>
      ))}
    </div>
  );
}

