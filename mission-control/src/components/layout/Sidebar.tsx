"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bell, FileText, Gauge, LifeBuoy, Megaphone, MessageSquareText, ShieldCheck, Tags, Users } from 'lucide-react';

const navItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: Gauge },
  { href: '/admin/pricing', label: 'Pricing', icon: Tags },
  { href: '/admin/promotions', label: 'Promotions', icon: Megaphone },
  { href: '/admin/schedule', label: 'Schedule', icon: Bell },
  { href: '/admin/templates', label: 'Templates', icon: MessageSquareText },
  { href: '/admin/files', label: 'Files', icon: FileText },
  { href: '/admin/sop', label: 'SOP Rules', icon: ShieldCheck },
  { href: '/admin/escalations', label: 'Escalations', icon: LifeBuoy },
  { href: '/admin/users', label: 'Users', icon: Users },
];

export default function Sidebar() {
  const pathname = usePathname();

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
        <p className="text-sm font-medium text-white">Friday Demo Admin</p>
        <p className="text-xs text-zinc-400">demo@friday.ai</p>
      </div>
    </aside>
  );
}

