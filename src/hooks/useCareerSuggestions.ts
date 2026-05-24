import { useCallback, useEffect, useState } from 'react';
import { careerService } from '@/services/db';
import { generateCareerSuggestions } from '@/services/api';
import {
  useOnboardingStore,
  useRiasecStore,
  useUserStore,
} from '@/store';
import type { CareerCard, CareerReaction, OnboardingAnswers } from '@/types';

export function useCareerSuggestions() {
  const session = useUserStore((s) => s.session);
  const onboarding = useOnboardingStore();
  const riasecProfile = useRiasecStore((s) => s.profile);
  const calculateRiasec = useRiasecStore((s) => s.calculateProfile);
  const [cards, setCards] = useState<CareerCard[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadExisting = useCallback(async () => {
    if (!session?.user) return;
    setLoading(true);
    const existing = await careerService.getCareerCards(session.user.id);
    setCards(existing);
    setLoading(false);
  }, [session?.user]);

  useEffect(() => {
    void loadExisting();
  }, [loadExisting]);

  const generateSuggestions = useCallback(
    async (answersOverride?: OnboardingAnswers) => {
      const answers: OnboardingAnswers = answersOverride ?? {
        passions: onboarding.passions,
        schoolSubjects: onboarding.schoolSubjects,
        freeTime: onboarding.freeTime,
        values: onboarding.values,
        workStyle: onboarding.workStyle,
      };
      const profile = riasecProfile ?? calculateRiasec();
      if (!profile) {
        setError('Lipsește profilul RIASEC. Completează evaluarea mai întâi.');
        return [];
      }
      setLoading(true);
      setError(null);
      try {
        const { cards: generated } = await generateCareerSuggestions(
          answers,
          profile,
          {
            name: (session?.user.user_metadata?.name as string) ?? null,
            grade: null,
            city: null,
          },
        );
        if (session?.user) {
          const saved = await careerService.saveCareerCards(
            session.user.id,
            generated,
          );
          setCards(saved);
        } else {
          setCards(generated);
        }
        return generated;
      } catch (err) {
        setError((err as Error).message);
        return [];
      } finally {
        setLoading(false);
      }
    },
    [calculateRiasec, onboarding, riasecProfile, session?.user],
  );

  const react = useCallback(
    async (cardId: string, reaction: CareerReaction) => {
      setCards((prev) =>
        prev.map((c) => (c.id === cardId ? { ...c, reaction } as CareerCard : c)),
      );
      await careerService.updateReaction(cardId, reaction);
    },
    [],
  );

  return {
    cards,
    loading,
    error,
    generateSuggestions,
    react,
    refresh: loadExisting,
  };
}
