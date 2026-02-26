"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/src/contexts/AuthContext';

export default function LoginPage() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await signIn(email, password);
    setLoading(false);

    if (!res.ok) {
      setError(res.error || 'Login failed');
      return;
    }

    router.push('/admin/dashboard');
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-950 p-4">
      <form onSubmit={onSubmit} className="w-full max-w-sm rounded-xl border border-zinc-800 bg-zinc-900 p-6 text-white">
        <h1 className="text-xl font-semibold">Login</h1>
        <p className="mt-2 text-sm text-zinc-400">Sign in with Supabase auth</p>

        <div className="mt-4 space-y-3">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            placeholder="email@company.com"
          />
          <input
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2"
            placeholder="••••••••"
          />
        </div>

        {error && <p className="mt-3 text-sm text-red-400">{error}</p>}

        <button disabled={loading} className="mt-4 w-full rounded-lg bg-green-500 px-4 py-2 font-medium text-black hover:bg-green-400 disabled:opacity-50">
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
    </main>
  );
}
