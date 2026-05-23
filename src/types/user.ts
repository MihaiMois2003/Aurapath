export type UserRole = 'student' | 'parent';

export interface InterestSignal {
  category: string;
  weight: number;
}

export interface UserProfile {
  id: string;
  role: UserRole;
  displayName?: string;
  city?: string;
  grade?: number;
  interests: InterestSignal[];
  values: string[];
  workStyle: WorkStyle[];
  createdAt: string;
  updatedAt: string;
}

export type WorkStyle =
  | 'analytical'
  | 'creative'
  | 'social'
  | 'hands-on'
  | 'independent'
  | 'leadership';

export interface OnboardingAnswers {
  passions: string[];
  schoolSubjects: string[];
  freeTime: string[];
  values: string[];
  workStyle: WorkStyle[];
}
