import { supabase } from '@/services/supabase';
import { MOCK_SCHOOLS } from '@/services/mock/schools';
import type { School, SchoolLevel } from '@/types';

interface DbSchool {
  id: string;
  name: string;
  level: SchoolLevel;
  address: string;
  latitude: number;
  longitude: number;
  city: string;
  specializations: string[];
  created_at: string;
}

function dbToSchool(row: DbSchool, severity: number | null = null, reportCount = 0): School {
  return {
    id: row.id,
    name: row.name,
    level: row.level,
    location: {
      latitude: row.latitude,
      longitude: row.longitude,
      address: row.address,
    },
    averageSeverity: (severity ?? null) as School['averageSeverity'],
    reportCount,
    specializations: row.specializations ?? [],
  };
}

export const schoolService = {
  async getSchools(): Promise<School[]> {
    const { data, error } = await supabase
      .from('schools')
      .select('*');
    if (error || !data || data.length === 0) {
      console.warn('[schoolService.getSchools] falling back to mock', error?.message);
      return MOCK_SCHOOLS;
    }
    return (data as DbSchool[]).map((row) => dbToSchool(row));
  },

  async getSchoolById(id: string): Promise<School | null> {
    const { data, error } = await supabase
      .from('schools')
      .select('*')
      .eq('id', id)
      .maybeSingle();
    if (error || !data) {
      return MOCK_SCHOOLS.find((s) => s.id === id) ?? null;
    }
    return dbToSchool(data as DbSchool);
  },
};
