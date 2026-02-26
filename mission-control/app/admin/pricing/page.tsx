import { mockPricing } from '@/src/lib/mockData';

export default function PricingPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Pricing Manager</h1>
        <button className="rounded-lg bg-green-500 px-4 py-2 font-medium text-black hover:bg-green-400">Add Plan</button>
      </div>
      <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
        <table className="w-full text-sm">
          <thead className="bg-zinc-800 text-zinc-300">
            <tr>
              <th className="px-4 py-3 text-left">Plan</th><th className="px-4 py-3 text-left">TH Name</th><th className="px-4 py-3 text-left">Type</th><th className="px-4 py-3 text-left">Price</th>
            </tr>
          </thead>
          <tbody>
            {mockPricing.map((item) => (
              <tr key={item.id} className="border-t border-zinc-800">
                <td className="px-4 py-3">{item.name}</td><td className="px-4 py-3">{item.name_th}</td><td className="px-4 py-3 capitalize">{item.price_type}</td><td className="px-4 py-3">฿{item.price.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

