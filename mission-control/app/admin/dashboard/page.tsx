import { mockEscalations, mockFiles, mockPricing, mockTemplates } from '@/src/lib/mockData';

const StatCard = ({
  label,
  value,
  cardClass,
  valueClass,
}: {
  label: string;
  value: string | number;
  cardClass: string;
  valueClass: string;
}) => (
  <div className={`rounded-xl border p-4 text-center ${cardClass}`}>
    <p className="text-sm text-zinc-300">{label}</p>
    <p className={`mt-2 text-2xl font-semibold ${valueClass}`}>{value}</p>
  </div>
);

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-zinc-400">Friday brain status overview</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Active Pricing Plans"
          value={mockPricing.length}
          cardClass="border-emerald-500/30 bg-emerald-500/10"
          valueClass="text-emerald-300"
        />
        <StatCard
          label="File Library Assets"
          value={mockFiles.length}
          cardClass="border-sky-500/30 bg-sky-500/10"
          valueClass="text-sky-300"
        />
        <StatCard
          label="Reply Templates"
          value={mockTemplates.length}
          cardClass="border-violet-500/30 bg-violet-500/10"
          valueClass="text-violet-300"
        />
        <StatCard
          label="Open Escalations"
          value={mockEscalations.filter((e) => e.status === 'open').length}
          cardClass="border-rose-500/30 bg-rose-500/10"
          valueClass="text-rose-300"
        />
      </div>
    </div>
  );
}
