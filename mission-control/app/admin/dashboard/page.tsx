import { mockEscalations, mockFiles, mockPricing, mockTemplates } from '@/src/lib/mockData';

const StatCard = ({ label, value }: { label: string; value: string | number }) => (
  <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
    <p className="text-sm text-zinc-400">{label}</p>
    <p className="mt-2 text-2xl font-semibold text-white">{value}</p>
  </div>
);

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-zinc-400">Friday brain status overview</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active Pricing Plans" value={mockPricing.length} />
        <StatCard label="File Library Assets" value={mockFiles.length} />
        <StatCard label="Reply Templates" value={mockTemplates.length} />
        <StatCard label="Open Escalations" value={mockEscalations.filter((e) => e.status === 'open').length} />
      </div>
    </div>
  );
}

