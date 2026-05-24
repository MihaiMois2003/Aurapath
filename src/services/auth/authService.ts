import type { Session } from '@supabase/supabase-js';
import { supabase } from '@/services/supabase';
import type { UserRole } from '@/types';

export interface AuthResult {
  session: Session | null;
  error: string | null;
}

function localizeError(message: string | null | undefined): string | null {
  if (!message) return null;
  const lower = message.toLowerCase();
  if (lower.includes('invalid login')) return 'Email sau parolă incorectă.';
  if (lower.includes('email not confirmed'))
    return 'Te rugăm să confirmi adresa de email.';
  if (lower.includes('user already registered'))
    return 'Există deja un cont cu acest email.';
  if (lower.includes('password should be at least'))
    return 'Parola trebuie să aibă cel puțin 6 caractere.';
  if (lower.includes('unable to validate email')) return 'Email invalid.';
  if (lower.includes('rate limit')) return 'Prea multe încercări. Așteaptă un moment.';
  return 'A apărut o eroare. Încearcă din nou.';
}

export const authService = {
  async signUp(
    email: string,
    password: string,
    name: string,
    role: UserRole,
  ): Promise<AuthResult> {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name, role },
      },
    });
    return { session: data.session, error: localizeError(error?.message) };
  },

  async signIn(email: string, password: string): Promise<AuthResult> {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    return { session: data.session, error: localizeError(error?.message) };
  },

  async signOut(): Promise<{ error: string | null }> {
    const { error } = await supabase.auth.signOut();
    return { error: localizeError(error?.message) };
  },

  async getSession(): Promise<Session | null> {
    const { data } = await supabase.auth.getSession();
    return data.session;
  },

  onAuthStateChange(callback: (session: Session | null) => void) {
    const { data } = supabase.auth.onAuthStateChange((_event, session) => {
      callback(session);
    });
    return () => data.subscription.unsubscribe();
  },
};
