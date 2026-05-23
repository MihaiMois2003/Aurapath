export type ActivityKind =
  | 'sport'
  | 'science'
  | 'arts'
  | 'tech'
  | 'language'
  | 'volunteering'
  | 'music';

export interface Activity {
  id: string;
  name: string;
  kind: ActivityKind;
  organization: string;
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  ageRange: [number, number];
  schedule: string;
  priceRon?: number;
  contactUrl?: string;
}
