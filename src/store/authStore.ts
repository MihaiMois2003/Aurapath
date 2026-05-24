import { create } from 'zustand';
import { authService } from '@/services/auth';
import type { UserRole } from '@/types';
import { useUserStore } from './userStore';
import { useOnboardingStore } from './onboardingStore';

interface AuthState {
  error: string | null;
  busy: boolean;
  signIn: (email: string, password: string) => Promise<boolean>;
  signUp: (
    email: string,
    password: string,
    name: string,
    role: UserRole,
  ) => Promise<boolean>;
  signOut: () => Promise<void>;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  error: null,
  busy: false,
  async signIn(email, password) {
    set({ busy: true, error: null });
    const { session, error } = await authService.signIn(email, password);
    set({ busy: false, error });
    if (error || !session) return false;
    useUserStore.getState().setSession(session);
    return true;
  },
  async signUp(email, password, name, role) {
    set({ busy: true, error: null });
    const { session, error } = await authService.signUp(
      email,
      password,
      name,
      role,
    );
    set({ busy: false, error });
    if (error) return false;
    useUserStore.getState().setRole(role);
    useUserStore.getState().setDisplayName(name);
    if (session) {
      useUserStore.getState().setSession(session);
    }
    return true;
  },
  async signOut() {
    set({ busy: true, error: null });
    await authService.signOut();
    useUserStore.getState().reset();
    useOnboardingStore.getState().reset();
    set({ busy: false });
  },
  clearError: () => set({ error: null }),
}));
