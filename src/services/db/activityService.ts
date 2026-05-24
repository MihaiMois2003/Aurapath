import { supabase } from '@/services/supabase';
import { MOCK_ACTIVITIES } from '@/services/mock/activities';
import type { Activity, ActivityKind } from '@/types';

interface DbActivity {
  id: string;
  name: string;
  kind: ActivityKind;
  organization: string;
  address: string;
  latitude: number;
  longitude: number;
  age_min: number;
  age_max: number;
  schedule: string;
  price_ron: number | null;
  contact_url: string | null;
  city: string;
  created_at: string;
}

function dbToActivity(row: DbActivity): Activity {
  return {
    id: row.id,
    name: row.name,
    kind: row.kind,
    organization: row.organization,
    location: {
      latitude: row.latitude,
      longitude: row.longitude,
      address: row.address,
    },
    ageRange: [row.age_min, row.age_max],
    schedule: row.schedule,
    priceRon: row.price_ron ?? undefined,
    contactUrl: row.contact_url ?? undefined,
  };
}

export const activityService = {
  async getActivities(): Promise<Activity[]> {
    const { data, error } = await supabase.from('activities').select('*');
    if (error || !data || data.length === 0) {
      console.warn('[activityService.getActivities] falling back to mock', error?.message);
      return MOCK_ACTIVITIES;
    }
    return (data as DbActivity[]).map(dbToActivity);
  },

  async getActivitiesByKind(kind: ActivityKind): Promise<Activity[]> {
    const all = await activityService.getActivities();
    return all.filter((a) => a.kind === kind);
  },
};
