export type Severity = 1 | 2 | 3 | 4 | 5;

export interface ReportLocation {
  latitude: number;
  longitude: number;
  schoolId?: string;
  schoolName?: string;
}

export interface PhotoReport {
  id: string;
  photoUri: string;
  description: string;
  aiSummary: string;
  severity: Severity;
  category: ReportCategory;
  location: ReportLocation;
  createdAt: string;
  reportedBy: string;
}

export type ReportCategory =
  | 'plumbing'
  | 'electrical'
  | 'structural'
  | 'furniture'
  | 'sanitation'
  | 'safety'
  | 'other';
