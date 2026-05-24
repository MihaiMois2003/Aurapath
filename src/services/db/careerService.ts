import { supabase } from '@/services/supabase';
import type { CareerCard, CareerReaction } from '@/types';

interface DbCareerCard {
  id: string;
  user_id: string;
  title: string;
  tagline: string;
  description: string;
  emoji: string;
  gradient: string[];
  skills: { name: string; matchLevel: number }[];
  day_in_the_life: string[];
  average_salary_ron: number | null;
  growth_outlook: 'low' | 'medium' | 'high' | 'explosive' | null;
  related_fields: string[];
  match_score: number;
  reaction: CareerReaction | null;
  reacted_at: string | null;
  created_at: string;
}

function dbToCard(row: DbCareerCard): CareerCard {
  return {
    id: row.id,
    title: row.title,
    tagline: row.tagline,
    description: row.description,
    matchScore: row.match_score,
    emoji: row.emoji,
    gradient: (row.gradient.length >= 2
      ? [row.gradient[0], row.gradient[1]]
      : ['#6C63FF', '#A78BFA']) as [string, string],
    skills: row.skills,
    dayInTheLife: row.day_in_the_life,
    averageSalaryRon: row.average_salary_ron ?? undefined,
    growthOutlook: row.growth_outlook ?? undefined,
    relatedFields: row.related_fields,
  };
}

export const careerService = {
  async saveCareerCards(
    userId: string,
    cards: CareerCard[],
  ): Promise<CareerCard[]> {
    const rows = cards.map((card) => ({
      user_id: userId,
      title: card.title,
      tagline: card.tagline,
      description: card.description,
      emoji: card.emoji,
      gradient: card.gradient,
      skills: card.skills,
      day_in_the_life: card.dayInTheLife,
      average_salary_ron: card.averageSalaryRon ?? null,
      growth_outlook: card.growthOutlook ?? null,
      related_fields: card.relatedFields,
      match_score: card.matchScore,
    }));
    const { data, error } = await supabase
      .from('career_cards')
      .insert(rows)
      .select();
    if (error) {
      console.warn('[careerService.saveCareerCards]', error.message);
      return cards;
    }
    return (data as DbCareerCard[]).map(dbToCard);
  },

  async getCareerCards(userId: string): Promise<CareerCard[]> {
    const { data, error } = await supabase
      .from('career_cards')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (error || !data) return [];
    return (data as DbCareerCard[]).map(dbToCard);
  },

  async updateReaction(
    cardId: string,
    reaction: CareerReaction,
  ): Promise<boolean> {
    const { error } = await supabase
      .from('career_cards')
      .update({ reaction, reacted_at: new Date().toISOString() })
      .eq('id', cardId);
    if (error) {
      console.warn('[careerService.updateReaction]', error.message);
      return false;
    }
    return true;
  },
};
