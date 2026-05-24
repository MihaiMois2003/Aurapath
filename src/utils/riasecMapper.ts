import type {
  OnboardingAnswers,
  RiasecDimension,
  RiasecScore,
} from '@/types';

type Hint = Partial<Record<RiasecDimension, number>>;

const FREE_TIME_HINTS: Record<string, Hint> = {
  coding: { I: 2, C: 1 },
  design: { A: 3 },
  sport: { R: 2, S: 1 },
  music: { A: 3 },
  volunteer: { S: 3 },
  cooking: { R: 1, A: 1 },
  theatre: { A: 2, S: 1 },
  photo: { A: 2, I: 1 },
  gaming: { I: 1, A: 1 },
  dance: { A: 2, S: 1 },
  reading: { I: 2, A: 1 },
  film: { A: 2 },
};

const SUBJECT_HINTS: Record<string, Hint> = {
  math: { I: 2, C: 1 },
  physics: { R: 2, I: 2 },
  chemistry: { I: 3 },
  biology: { I: 2, S: 1 },
  cs: { I: 2, C: 2 },
  history: { S: 1, I: 1 },
  geography: { R: 1, I: 1 },
  literature: { A: 3 },
  foreign: { S: 2, A: 1 },
  arts: { A: 3 },
  music: { A: 3 },
  pe: { R: 2, S: 1 },
};

const PASSION_HINTS: Record<string, Hint> = {
  help: { S: 3 },
  solve: { I: 2, C: 1 },
  create: { A: 3 },
  lead: { E: 3 },
  nature: { R: 2, I: 1 },
  understand: { I: 3 },
  perform: { A: 2, E: 1 },
  analyze: { I: 2, C: 2 },
  build: { R: 3 },
  teach: { S: 3 },
};

const VALUES_HINTS: Record<string, Hint> = {
  creativity: { A: 2 },
  impact: { S: 2 },
  innovation: { I: 2, E: 1 },
  adventure: { R: 1, E: 1 },
  stability: { C: 2 },
  freedom: { A: 1, E: 1 },
  nature: { R: 2 },
};

const WORK_STYLE_HINTS: Record<string, Hint> = {
  analytical: { I: 2, C: 2 },
  creative: { A: 3 },
  social: { S: 3 },
  'hands-on': { R: 3 },
  independent: { I: 1, A: 1 },
  leadership: { E: 3 },
};

function applyHints(
  acc: RiasecScore,
  ids: string[],
  table: Record<string, Hint>,
): void {
  for (const id of ids) {
    const hint = table[id];
    if (!hint) continue;
    for (const key of Object.keys(hint) as RiasecDimension[]) {
      acc[key] += hint[key] ?? 0;
    }
  }
}

/**
 * Maps onboarding answers to estimated RIASEC tendencies.
 * Used only as additional context for the AI — never replaces the
 * actual RIASEC scores from the assessment.
 */
export function mapOnboardingToRiasecHints(
  answers: OnboardingAnswers,
): Partial<RiasecScore> {
  const acc: RiasecScore = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 };
  applyHints(acc, answers.freeTime, FREE_TIME_HINTS);
  applyHints(acc, answers.schoolSubjects, SUBJECT_HINTS);
  applyHints(acc, answers.passions, PASSION_HINTS);
  applyHints(acc, answers.values, VALUES_HINTS);
  applyHints(acc, answers.workStyle, WORK_STYLE_HINTS);

  const result: Partial<RiasecScore> = {};
  (Object.keys(acc) as RiasecDimension[]).forEach((dim) => {
    if (acc[dim] > 0) result[dim] = acc[dim];
  });
  return result;
}
