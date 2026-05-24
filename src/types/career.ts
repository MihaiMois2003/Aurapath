export type CareerReaction = 'love' | 'curious' | 'skip';

export interface CareerSkill {
  name: string;
  matchLevel: number;
}

export interface CareerCard {
  id: string;
  title: string;
  tagline: string;
  description: string;
  matchScore: number;
  emoji: string;
  gradient: [string, string];
  skills: CareerSkill[];
  dayInTheLife: string[];
  averageSalaryRon?: number;
  growthOutlook?: 'low' | 'medium' | 'high' | 'explosive';
  relatedFields: string[];
  riasecDimensions?: RiasecDimension[];
  whyYou?: string;
}

export interface CareerReactionRecord {
  cardId: string;
  reaction: CareerReaction;
  reactedAt: string;
}

export type RiasecDimension = 'R' | 'I' | 'A' | 'S' | 'E' | 'C';

export interface RiasecScore {
  R: number;
  I: number;
  A: number;
  S: number;
  E: number;
  C: number;
}

export interface RiasecAnswer {
  questionIndex: number;
  score: number;
}

export interface RiasecProfile {
  scores: RiasecScore;
  dominantCode: string;
  dominantDimensions: RiasecDimension[];
}
