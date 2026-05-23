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
}

export interface CareerReactionRecord {
  cardId: string;
  reaction: CareerReaction;
  reactedAt: string;
}
