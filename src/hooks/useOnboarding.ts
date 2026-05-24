import { useCallback, useState } from 'react';
import {
  careerService,
  onboardingService,
  profileService,
} from '@/services/db';
import { generateCareerSuggestions } from '@/services/api';
import {
  useOnboardingStore,
  useRiasecStore,
  useUserStore,
} from '@/store';
import type { OnboardingAnswers, RiasecProfile } from '@/types';

export function useOnboarding() {
  const store = useOnboardingStore();
  const session = useUserStore((s) => s.session);
  const completeOnboarding = useUserStore((s) => s.completeOnboarding);
  const calculateProfile = useRiasecStore((s) => s.calculateProfile);
  const currentRiasec = useRiasecStore((s) => s.profile);
  const [submitting, setSubmitting] = useState(false);

  const submitOnboarding = useCallback(async () => {
    setSubmitting(true);
    const answers: OnboardingAnswers = {
      passions: store.passions,
      schoolSubjects: store.schoolSubjects,
      freeTime: store.freeTime,
      values: store.values,
      workStyle: store.workStyle,
    };
    const riasecProfile: RiasecProfile | null =
      currentRiasec ?? calculateProfile();

    let savedAnswers = false;
    let careersGenerated = false;

    try {
      if (session?.user) {
        savedAnswers = await onboardingService.saveOnboardingAnswers(
          session.user.id,
          answers,
          riasecProfile,
        );
        await profileService.setOnboardingCompleted(session.user.id);
      } else {
        savedAnswers = true;
      }

      if (riasecProfile) {
        const { cards } = await generateCareerSuggestions(
          answers,
          riasecProfile,
          {
            name: (session?.user.user_metadata?.name as string) ?? null,
            grade: null,
            city: null,
          },
        );
        if (session?.user && cards.length > 0) {
          await careerService.saveCareerCards(session.user.id, cards);
        }
        careersGenerated = cards.length > 0;
      }

      completeOnboarding();
    } catch (err) {
      console.warn('[useOnboarding.submit]', err);
    } finally {
      setSubmitting(false);
    }

    return { savedAnswers, careersGenerated };
  }, [
    calculateProfile,
    completeOnboarding,
    currentRiasec,
    session?.user,
    store,
  ]);

  return {
    ...store,
    submitting,
    submitOnboarding,
  };
}
