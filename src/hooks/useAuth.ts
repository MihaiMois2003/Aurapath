import { useAuthStore, useUserStore } from '@/store';

export function useAuth() {
  const session = useUserStore((s) => s.session);
  const loading = useUserStore((s) => s.loading);
  const error = useAuthStore((s) => s.error);
  const busy = useAuthStore((s) => s.busy);
  const signIn = useAuthStore((s) => s.signIn);
  const signUp = useAuthStore((s) => s.signUp);
  const signOut = useAuthStore((s) => s.signOut);
  const clearError = useAuthStore((s) => s.clearError);

  return {
    session,
    loading,
    error,
    busy,
    signIn,
    signUp,
    signOut,
    clearError,
  };
}
