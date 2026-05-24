import { create } from 'zustand';
import {
  RIASEC_DIMENSIONS,
  RIASEC_QUESTIONS,
  RIASEC_TOTAL_QUESTIONS,
} from '@/constants/riasec';
import type {
  RiasecAnswer,
  RiasecDimension,
  RiasecProfile,
  RiasecScore,
} from '@/types';

interface RiasecState {
  answers: RiasecAnswer[];
  currentQuestion: number;
  isComplete: boolean;
  profile: RiasecProfile | null;
  previousProfile: RiasecProfile | null;
  isRetake: boolean;
  totalQuestions: number;
  setAnswer: (questionIndex: number, score: number) => void;
  goToPrevious: () => void;
  setProfile: (profile: RiasecProfile) => void;
  reset: () => void;
  startRetake: () => void;
  calculateProfile: () => RiasecProfile | null;
}

const EMPTY_SCORE: RiasecScore = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };

function computeProfile(answers: RiasecAnswer[]): RiasecProfile | null {
  if (answers.length === 0) return null;
  const raw: RiasecScore = { ...EMPTY_SCORE };
  for (const dim of RIASEC_DIMENSIONS) raw[dim] = 0;

  for (const ans of answers) {
    const question = RIASEC_QUESTIONS[ans.questionIndex];
    if (!question) continue;
    raw[question.dimension] += ans.score;
  }

  const normalized: RiasecScore = { ...EMPTY_SCORE };
  for (const dim of RIASEC_DIMENSIONS) {
    const v = ((raw[dim] - 4) / 16) * 100;
    normalized[dim] = Math.max(0, Math.min(100, Math.round(v)));
  }

  const ranked: RiasecDimension[] = [...RIASEC_DIMENSIONS].sort(
    (a, b) => normalized[b] - normalized[a],
  );
  const dominantDimensions = ranked.slice(0, 3);
  const dominantCode = dominantDimensions.join('');

  return { scores: normalized, dominantCode, dominantDimensions };
}

export const useRiasecStore = create<RiasecState>((set, get) => ({
  answers: [],
  currentQuestion: 0,
  isComplete: false,
  profile: null,
  previousProfile: null,
  isRetake: false,
  totalQuestions: RIASEC_TOTAL_QUESTIONS,

  setAnswer: (questionIndex, score) => {
    set((state) => {
      const existingIdx = state.answers.findIndex(
        (a) => a.questionIndex === questionIndex,
      );
      const nextAnswers =
        existingIdx >= 0
          ? state.answers.map((a, i) =>
              i === existingIdx ? { questionIndex, score } : a,
            )
          : [...state.answers, { questionIndex, score }];

      const nextQuestion = Math.min(
        RIASEC_TOTAL_QUESTIONS - 1,
        questionIndex + 1,
      );
      const isComplete = nextAnswers.length === RIASEC_TOTAL_QUESTIONS;

      return {
        answers: nextAnswers,
        currentQuestion:
          questionIndex === RIASEC_TOTAL_QUESTIONS - 1
            ? questionIndex
            : nextQuestion,
        isComplete,
      };
    });
  },

  goToPrevious: () =>
    set((state) => ({
      currentQuestion: Math.max(0, state.currentQuestion - 1),
    })),

  setProfile: (profile) => set({ profile }),

  reset: () =>
    set({
      answers: [],
      currentQuestion: 0,
      isComplete: false,
      profile: null,
    }),

  startRetake: () =>
    set((state) => ({
      previousProfile: state.profile,
      isRetake: true,
      answers: [],
      currentQuestion: 0,
      isComplete: false,
      profile: null,
    })),

  calculateProfile: () => {
    const profile = computeProfile(get().answers);
    if (profile) set({ profile });
    return profile;
  },
}));
