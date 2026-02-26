"use client";

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { createClient } from '@/src/lib/supabase';
import { toAsync } from '@/src/lib/supabaseHelpers';
import type { Profile } from '@/src/types';

type AuthContextType = {
  user: Profile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signOut: () => Promise<void>;
};

const supabase = createClient();

const mockUser: Profile = {
  id: 'demo-user',
  email: 'demo@friday.ai',
  full_name: 'Friday Demo Admin',
  role: 'admin',
  is_active: true,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signIn: async () => ({ ok: true }),
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);

  const hydrateUser = async () => {
    const authRes: any = await toAsync(supabase.auth.getUser());
    const authUser = authRes?.data?.user;

    if (!authUser) {
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL.includes('your-project')) {
        setUser(mockUser);
      } else {
        setUser(null);
      }
      setLoading(false);
      return;
    }

    const profileRes: any = await toAsync(supabase.from('profiles').select('*').eq('id', authUser.id));
    const profile = Array.isArray(profileRes?.data) ? profileRes.data[0] : profileRes?.data;

    setUser(
      profile
        ? (profile as Profile)
        : {
            id: authUser.id,
            email: authUser.email || '',
            role: 'agent',
            is_active: true,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
    );
    setLoading(false);
  };

  useEffect(() => {
    hydrateUser();
    const sub: any = supabase.auth.onAuthStateChange(() => {
      hydrateUser();
    });
    return () => sub?.data?.subscription?.unsubscribe?.();
  }, []);

  const signIn: AuthContextType['signIn'] = async (email, password) => {
    const res: any = await toAsync(supabase.auth.signInWithPassword({ email, password }));
    if (res?.error) return { ok: false, error: res.error.message };
    await hydrateUser();
    return { ok: true };
  };

  const signOut = async () => {
    await toAsync(supabase.auth.signOut());
    setUser(null);
  };

  const value = useMemo(() => ({ user, loading, signIn, signOut }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
