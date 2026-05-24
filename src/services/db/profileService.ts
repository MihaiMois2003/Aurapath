import { supabase } from '@/services/supabase';
import type { UserRole } from '@/types';

export interface DbProfile {
  id: string;
  name: string | null;
  role: UserRole;
  school: string | null;
  grade: number | null;
  city: string | null;
  xp: number;
  level: number;
  onboarding_completed: boolean;
  created_at: string;
}

export const profileService = {
  async getProfile(userId: string): Promise<DbProfile | null> {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    if (error) {
      console.warn('[profileService.getProfile]', error.message);
      return null;
    }
    return data as DbProfile;
  },

  async updateProfile(
    userId: string,
    patch: Partial<Omit<DbProfile, 'id' | 'created_at'>>,
  ): Promise<DbProfile | null> {
    const { data, error } = await supabase
      .from('profiles')
      .update(patch)
      .eq('id', userId)
      .select()
      .single();
    if (error) {
      console.warn('[profileService.updateProfile]', error.message);
      return null;
    }
    return data as DbProfile;
  },

  async setOnboardingCompleted(userId: string): Promise<boolean> {
    const { error } = await supabase
      .from('profiles')
      .update({ onboarding_completed: true })
      .eq('id', userId);
    if (error) {
      console.warn('[profileService.setOnboardingCompleted]', error.message);
      return false;
    }
    return true;
  },

  async addXp(userId: string, amount: number): Promise<void> {
    const profile = await profileService.getProfile(userId);
    if (!profile) return;
    const xp = profile.xp + amount;
    const level = Math.floor(xp / 100) + 1;
    await profileService.updateProfile(userId, { xp, level });
  },
};
