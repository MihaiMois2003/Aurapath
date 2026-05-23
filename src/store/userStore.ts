import { create } from 'zustand';
import type { UserRole } from '@/types';

interface UserState {
  role: UserRole | null;
  displayName: string | null;
  hasCompletedOnboarding: boolean;
  setRole: (role: UserRole) => void;
  setDisplayName: (name: string) => void;
  completeOnboarding: () => void;
  reset: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  role: null,
  displayName: null,
  hasCompletedOnboarding: false,
  setRole: (role) => set({ role }),
  setDisplayName: (displayName) => set({ displayName }),
  completeOnboarding: () => set({ hasCompletedOnboarding: true }),
  reset: () =>
    set({ role: null, displayName: null, hasCompletedOnboarding: false }),
}));
