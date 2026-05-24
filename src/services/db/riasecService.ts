import { supabase } from '@/services/supabase';
import type { RiasecProfile, RiasecScore } from '@/types';

export interface DbRiasecProfile {
  id: string;
  user_id: string;
  scores: RiasecScore;
  dominant_code: string;
  dominant_dimensions: string[];
  personality_description: string | null;
  created_at: string;
}

export const riasecService = {
  async saveProfile(
    userId: string,
    profile: RiasecProfile,
    personalityDescription: string | null,
  ): Promise<boolean> {
    const { error } = await supabase.from('riasec_profiles').insert({
      user_id: userId,
      scores: profile.scores,
      dominant_code: profile.dominantCode,
      dominant_dimensions: profile.dominantDimensions,
      personality_description: personalityDescription,
    });
    if (error) {
      console.warn('[riasecService.saveProfile]', error.message);
      return false;
    }
    return true;
  },

  async getLatestProfile(userId: string): Promise<DbRiasecProfile | null> {
    const { data, error } = await supabase
      .from('riasec_profiles')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .single();
    if (error) {
      console.warn('[riasecService.getLatestProfile]', error.message);
      return null;
    }
    return data as DbRiasecProfile;
  },

  async getHistory(userId: string): Promise<DbRiasecProfile[]> {
    const { data, error } = await supabase
      .from('riasec_profiles')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(10);
    if (error) {
      console.warn('[riasecService.getHistory]', error.message);
      return [];
    }
    return (data ?? []) as DbRiasecProfile[];
  },
};
