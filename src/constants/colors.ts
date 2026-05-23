export const Colors = {
  background: '#0A0A0F',
  surface: '#13131A',
  surfaceElevated: '#1A1A23',
  card: '#1C1C27',
  cardBorder: '#2A2A38',

  primary: '#6C63FF',
  primaryLight: '#8B85FF',
  primaryDark: '#4A43D9',
  accent: '#FF6584',
  glow: '#A78BFA',

  textPrimary: '#FFFFFF',
  textSecondary: '#A0A0B0',
  textMuted: '#606070',
  textInverse: '#0A0A0F',

  success: '#4ADE80',
  warning: '#FBBF24',
  danger: '#EF4444',

  severity1: '#4ADE80',
  severity2: '#A3E635',
  severity3: '#FBBF24',
  severity4: '#F97316',
  severity5: '#DC2626',

  overlay: 'rgba(10, 10, 15, 0.7)',
  glassBorder: 'rgba(255, 255, 255, 0.08)',
  glassFill: 'rgba(255, 255, 255, 0.04)',
} as const;

export type ColorToken = keyof typeof Colors;

export const SeverityScale = [
  Colors.severity1,
  Colors.severity2,
  Colors.severity3,
  Colors.severity4,
  Colors.severity5,
] as const;
