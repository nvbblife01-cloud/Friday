"use client";

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Sidebar from '@/src/components/layout/Sidebar';
import { useAuth } from '@/src/contexts/AuthContext';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace('/auth/login');
      return;
    }

    const isAdminArea = ['/admin/users'].some((x) => pathname.startsWith(x));
    const hasAccess = user.role === 'owner' || user.role === 'admin';
    if (isAdminArea && !hasAccess) router.replace('/admin/dashboard');
  }, [user, loading, router, pathname]);

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center bg-zinc-950 text-zinc-400">Loading...</div>;
  }

  if (!user) return null;

  return (
    <div className="flex min-h-screen bg-zinc-950 text-white">
      <Sidebar />
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
