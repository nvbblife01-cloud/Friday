"use client";

import { useEffect, useMemo, useState } from 'react';
import { createClient } from '@/src/lib/supabase';
import { mockPricing } from '@/src/lib/mockData';
import { toAsync } from '@/src/lib/supabaseHelpers';
import type { Pricing } from '@/src/types';

type PricingForm = { name: string; name_th: string; price: number; price_type: Pricing['price_type'] };
const emptyForm: PricingForm = { name: '', name_th: '', price: 0, price_type: 'session' };

export default function PricingPage() {
  const supabase = useMemo(() => createClient(), []);
  const [items, setItems] = useState<Pricing[]>(mockPricing);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    (async () => {
      const res: any = await toAsync(supabase.from('pricing').select('*').order('created_at'));
      if (res?.data?.length) setItems(res.data as Pricing[]);
    })();
  }, [supabase]);

  const addItem = async () => {
    if (!form.name || form.price <= 0) return;
    setLoading(true);
    const payload = { ...form, is_active: true };
    const res: any = await toAsync(supabase.from('pricing').insert(payload).select('*'));
    if (res?.data?.[0]) {
      setItems((prev) => [...prev, res.data[0]]);
    } else {
      setItems((prev) => [...prev, { id: crypto.randomUUID(), ...payload } as Pricing]);
    }
    setForm(emptyForm);
    setLoading(false);
  };

  const removeItem = async (id: string) => {
    await toAsync(supabase.from('pricing').delete().eq('id', id));
    setItems((prev) => prev.filter((x) => x.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Pricing Manager</h1>
      </div>

      <div className="grid gap-2 rounded-xl border border-zinc-800 bg-zinc-900 p-4 md:grid-cols-5">
        <input className="rounded border border-zinc-700 bg-zinc-950 px-3 py-2" placeholder="Plan name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} />
        <input className="rounded border border-zinc-700 bg-zinc-950 px-3 py-2" placeholder="ชื่อไทย" value={form.name_th} onChange={(e) => setForm((f) => ({ ...f, name_th: e.target.value }))} />
        <select className="rounded border border-zinc-700 bg-zinc-950 px-3 py-2" value={form.price_type} onChange={(e) => setForm((f) => ({ ...f, price_type: e.target.value as Pricing['price_type'] }))}>
          <option value="session">Session</option><option value="monthly">Monthly</option><option value="package">Package</option>
        </select>
        <input type="number" className="rounded border border-zinc-700 bg-zinc-950 px-3 py-2" placeholder="Price" value={form.price || ''} onChange={(e) => setForm((f) => ({ ...f, price: Number(e.target.value) }))} />
        <button onClick={addItem} disabled={loading} className="rounded-lg bg-green-500 px-4 py-2 font-medium text-black hover:bg-green-400 disabled:opacity-50">Add Plan</button>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
        <table className="w-full text-sm">
          <thead className="bg-zinc-800 text-zinc-300">
            <tr><th className="px-4 py-3 text-left">Plan</th><th className="px-4 py-3 text-left">TH Name</th><th className="px-4 py-3 text-left">Type</th><th className="px-4 py-3 text-left">Price</th><th className="px-4 py-3 text-left">Action</th></tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id} className="border-t border-zinc-800">
                <td className="px-4 py-3">{item.name}</td><td className="px-4 py-3">{item.name_th}</td><td className="px-4 py-3 capitalize">{item.price_type}</td><td className="px-4 py-3">฿{item.price.toLocaleString()}</td>
                <td className="px-4 py-3"><button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-300">Delete</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
