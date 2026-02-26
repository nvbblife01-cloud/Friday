"use client";

import { useEffect, useMemo, useState } from 'react';
import { createClient } from '@/src/lib/supabase';
import { toAsync } from '@/src/lib/supabaseHelpers';
import type { Profile } from '@/src/types';

const empty = { email: '', full_name: '', role: 'agent' as Profile['role'] };

export default function UsersPage() {
  const supabase = useMemo(() => createClient(), []);
  const [users, setUsers] = useState<Profile[]>([]);
  const [form, setForm] = useState(empty);

  const load = async () => {
    const res: any = await toAsync(supabase.from('profiles').select('*').order('created_at'));
    if (res?.data) setUsers(res.data as Profile[]);
  };

  useEffect(() => {
    load();
  }, []);

  const createMember = async () => {
    if (!form.email) return;
    const payload = {
      id: crypto.randomUUID(),
      email: form.email,
      full_name: form.full_name,
      role: form.role,
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    const res: any = await toAsync(supabase.from('profiles').insert(payload).select('*'));
    if (res?.data?.[0]) setUsers((p) => [res.data[0], ...p]);
    else setUsers((p) => [payload as Profile, ...p]);
    setForm(empty);
  };

  const updateRole = async (id: string, role: Profile['role']) => {
    await toAsync(supabase.from('profiles').update({ role, updated_at: new Date().toISOString() }).eq('id', id));
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, role } : u)));
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Team Management</h1>

      <div className="grid gap-2 rounded-xl border border-zinc-800 bg-zinc-900 p-4 md:grid-cols-4">
        <input className="rounded border border-zinc-700 bg-zinc-950 px-3 py-2" placeholder="email" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} />
        <input className="rounded border border-zinc-700 bg-zinc-950 px-3 py-2" placeholder="full name" value={form.full_name} onChange={(e) => setForm((f) => ({ ...f, full_name: e.target.value }))} />
        <select className="rounded border border-zinc-700 bg-zinc-950 px-3 py-2" value={form.role} onChange={(e) => setForm((f) => ({ ...f, role: e.target.value as Profile['role'] }))}>
          <option value="owner">owner</option>
          <option value="admin">admin</option>
          <option value="agent">agent</option>
        </select>
        <button onClick={createMember} className="rounded-lg bg-green-500 px-4 py-2 font-medium text-black hover:bg-green-400">Add member</button>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
        <table className="w-full text-sm">
          <thead className="bg-zinc-800 text-zinc-300">
            <tr><th className="px-4 py-3 text-left">Name</th><th className="px-4 py-3 text-left">Email</th><th className="px-4 py-3 text-left">Role</th></tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-zinc-800">
                <td className="px-4 py-3">{u.full_name || '-'}</td>
                <td className="px-4 py-3">{u.email}</td>
                <td className="px-4 py-3">
                  <select className="rounded border border-zinc-700 bg-zinc-950 px-2 py-1" value={u.role} onChange={(e) => updateRole(u.id, e.target.value as Profile['role'])}>
                    <option value="owner">owner</option>
                    <option value="admin">admin</option>
                    <option value="agent">agent</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
