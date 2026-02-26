"use client";

import { createContext, useContext, useMemo, useState } from 'react';
import type { Profile } from '@/src/types';

type AuthContextType = {
  user: Profile | null;
  loading: boolean;
  signOut: () => Promise<void>;
};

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
  user: mockUser,
  loading: false,
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user] = useState<Profile | null>(mockUser);

  const value = useMemo(
    () => ({
      user,
      loading: false,
      signOut: async () => {},
    }),
    [user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);

