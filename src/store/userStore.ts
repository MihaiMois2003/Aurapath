import type { Session } from '@supabase/supabase-js';
import { create } from 'zustand';
import type { UserRole } from '@/types';

interface UserState {
  session: Session | null;
  loading: boolean;
  role: UserRole | null;
  displayName: string | null;
  hasCompletedOnboarding: boolean;
  setSession: (session: Session | null) => void;
  setLoading: (loading: boolean) => void;
  setRole: (role: UserRole) => void;
  setDisplayName: (name: string) => void;
  completeOnboarding: () => void;
  reset: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  session: null,
  loading: true,
  role: null,
  displayName: null,
  hasCompletedOnboarding: false,
  setSession: (session) => set({ session }),
  setLoading: (loading) => set({ loading }),
  setRole: (role) => set({ role }),
  setDisplayName: (displayName) => set({ displayName }),
  completeOnboarding: () => set({ hasCompletedOnboarding: true }),
  reset: () =>
    set({
      session: null,
      role: null,
      displayName: null,
      hasCompletedOnboarding: false,
    }),
}));
