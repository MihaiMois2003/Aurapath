import { supabase } from '@/services/supabase';
import type { OnboardingAnswers, RiasecProfile } from '@/types';

export const onboardingService = {
  async saveOnboardingAnswers(
    userId: string,
    answers: OnboardingAnswers,
    riasecProfile: RiasecProfile | null = null,
  ): Promise<boolean> {
    const payload = {
      user_id: userId,
      passions: answers.passions,
      school_subjects: answers.schoolSubjects,
      free_time: answers.freeTime,
      values: answers.values,
      work_style: answers.workStyle,
      riasec_profile: riasecProfile,
    };
    const { error } = await supabase
      .from('onboarding_answers')
      .insert(payload);
    if (error) {
      console.warn('[onboardingService.save]', error.message);
      return false;
    }
    return true;
  },

  async getLatestAnswers(userId: string): Promise<{
    answers: OnboardingAnswers;
    riasecProfile: RiasecProfile | null;
  } | null> {
    const { data, error } = await supabase
      .from('onboarding_answers')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .limit(1)
      .maybeSingle();
    if (error || !data) return null;
    return {
      answers: {
        passions: data.passions ?? [],
        schoolSubjects: data.school_subjects ?? [],
        freeTime: data.free_time ?? [],
        values: data.values ?? [],
        workStyle: data.work_style ?? [],
      },
      riasecProfile: (data.riasec_profile as RiasecProfile | null) ?? null,
    };
  },
};
