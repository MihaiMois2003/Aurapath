import { create } from 'zustand';
import type { OnboardingAnswers, WorkStyle } from '@/types';

type QuestionKey = keyof OnboardingAnswers;

interface OnboardingState extends OnboardingAnswers {
  currentStep: number;
  totalSteps: number;
  toggle: (key: QuestionKey, value: string) => void;
  setWorkStyle: (values: WorkStyle[]) => void;
  setStep: (step: number) => void;
  reset: () => void;
}

const INITIAL: OnboardingAnswers = {
  passions: [],
  schoolSubjects: [],
  freeTime: [],
  values: [],
  workStyle: [],
};

export const useOnboardingStore = create<OnboardingState>((set) => ({
  ...INITIAL,
  currentStep: 0,
  totalSteps: 5,
  toggle: (key, value) =>
    set((state) => {
      const current = state[key] as string[];
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...state, [key]: next };
    }),
  setWorkStyle: (workStyle) => set({ workStyle }),
  setStep: (currentStep) => set({ currentStep }),
  reset: () => set({ ...INITIAL, currentStep: 0 }),
}));
