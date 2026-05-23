import type { Severity } from './report';

export type SchoolLevel = 'gimnaziu' | 'liceu' | 'universitate';

export interface School {
  id: string;
  name: string;
  level: SchoolLevel;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  averageSeverity: Severity | null;
  reportCount: number;
  specializations: string[];
}
