import { mockPromotions } from '@/src/lib/mockData';

export default function PromotionsPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Promotions</h1>
      {mockPromotions.map((promo) => (
        <div key={promo.id} className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
          <p className="text-lg font-medium">{promo.name} <span className="text-green-400">({promo.code})</span></p>
          <p className="text-zinc-400">{promo.discount_type === 'percentage' ? `${promo.discount_value}% off` : `฿${promo.discount_value} off`}</p>
        </div>
      ))}
    </div>
  );
}

