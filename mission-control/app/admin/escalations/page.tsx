"use client";

import { useEffect, useState } from 'react';
import type { Escalation, Profile } from '@/src/types';

type EscalationExt = Escalation & { assigned_to?: string; resolution_note?: string };

export default function EscalationsPage() {
  const [items, setItems] = useState<EscalationExt[]>([]);
  const [agents, setAgents] = useState<Profile[]>([]);

  const load = async () => {
    const [es, us] = await Promise.all([fetch('/api/escalations').then((r) => r.json()), fetch('/api/profiles').then((r) => r.json()).catch(() => ({ profiles: [] }))]);
    setItems(es.tickets || []);
    setAgents(us.profiles || []);
  };

  useEffect(() => {
    load();
  }, []);

  const patch = async (id: string, payload: Partial<EscalationExt>) => {
    await fetch('/api/escalations', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, ...payload }),
    });
    setItems((prev) => prev.map((e) => (e.id === id ? { ...e, ...payload } : e)));
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Escalations Workflow</h1>
      <div className="grid gap-4">
        {items.map((e) => (
          <div key={e.id} className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="font-medium">{e.reason}</p>
              <span className="rounded bg-red-500/20 px-2 py-1 text-xs text-red-300">{e.priority}</span>
            </div>
            <p className="mt-1 text-sm text-zinc-400">Category: {e.reason_category}</p>

            <div className="mt-3 grid gap-2 md:grid-cols-3">
              <select className="rounded border border-zinc-700 bg-zinc-950 px-2 py-2" value={e.status} onChange={(ev) => patch(e.id, { status: ev.target.value as Escalation['status'] })}>
                <option value="open">open</option>
                <option value="in_progress">in_progress</option>
                <option value="resolved">resolved</option>
                <option value="closed">closed</option>
              </select>

              <select className="rounded border border-zinc-700 bg-zinc-950 px-2 py-2" value={e.priority} onChange={(ev) => patch(e.id, { priority: ev.target.value as Escalation['priority'] })}>
                <option value="low">low</option>
                <option value="medium">medium</option>
                <option value="high">high</option>
                <option value="urgent">urgent</option>
              </select>

              <select className="rounded border border-zinc-700 bg-zinc-950 px-2 py-2" value={e.assigned_to || ''} onChange={(ev) => patch(e.id, { assigned_to: ev.target.value || undefined })}>
                <option value="">Unassigned</option>
                {agents.map((u) => (
                  <option key={u.id} value={u.id}>{u.full_name || u.email}</option>
                ))}
              </select>
            </div>

            <textarea
              className="mt-2 w-full rounded border border-zinc-700 bg-zinc-950 px-3 py-2"
              placeholder="Resolution note"
              defaultValue={e.resolution_note || ''}
              onBlur={(ev) => patch(e.id, { resolution_note: ev.target.value })}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
