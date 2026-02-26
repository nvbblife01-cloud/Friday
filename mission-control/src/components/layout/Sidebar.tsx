"use client";

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Bell, FileText, Gauge, Inbox, LifeBuoy, LogOut, Megaphone, MessageSquareText, ShieldCheck, Tags, Users } from 'lucide-react';
import { useAuth } from '@/src/contexts/AuthContext';

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: Gauge },
  { href: '/admin/pricing', label: 'Pricing', icon: Tags },
  { href: '/admin/promotions', label: 'Promotions', icon: Megaphone },
  { href: '/admin/schedule', label: 'Schedule', icon: Bell },
  { href: '/admin/templates', label: 'Templates', icon: MessageSquareText },
  { href: '/admin/files', label: 'Files', icon: FileText },
  { href: '/admin/inbox', label: 'Inbox', icon: Inbox },
  { href: '/admin/sop', label: 'SOP Rules', icon: ShieldCheck },
  { href: '/admin/escalations', label: 'Escalations', icon: LifeBuoy },
  { href: '/admin/users', label: 'Users', icon: Users },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut } = useAuth();

  const onSignOut = async () => {
    await signOut();
    router.push('/auth/login');
  };

  return (
    <aside className="w-72 shrink-0 border-r border-zinc-800 bg-zinc-950 p-4">
      <div className="mb-8 rounded-xl border border-zinc-800 bg-zinc-900 p-4">
        <p className="text-xs uppercase tracking-wider text-zinc-400">Friday AI</p>
        <h1 className="mt-1 text-xl font-semibold text-white">Mission Control</h1>
      </div>

      <nav className="space-y-1">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${
                active ? 'bg-green-500 text-black' : 'text-zinc-300 hover:bg-zinc-800 hover:text-white'
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 rounded-xl border border-zinc-800 bg-zinc-900 p-4">
        <p className="text-sm font-medium text-white">{user?.full_name || 'User'}</p>
        <p className="text-xs text-zinc-400">{user?.email || '-'}</p>
        <p className="mt-1 text-xs uppercase text-zinc-500">role: {user?.role || 'guest'}</p>

        <button onClick={onSignOut} className="mt-3 inline-flex items-center gap-2 rounded-lg bg-zinc-800 px-3 py-1.5 text-xs hover:bg-zinc-700">
          <LogOut size={13} /> Sign out
        </button>
      </div>
    </aside>
  );
}
