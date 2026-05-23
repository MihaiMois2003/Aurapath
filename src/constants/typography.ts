import type { TextStyle } from 'react-native';

export const FontWeights = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  heavy: '800',
} as const satisfies Record<string, TextStyle['fontWeight']>;

export const Typography = {
  display: {
    fontSize: 56,
    lineHeight: 60,
    fontWeight: FontWeights.heavy,
    letterSpacing: -1,
  },
  h1: {
    fontSize: 34,
    lineHeight: 40,
    fontWeight: FontWeights.bold,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: 26,
    lineHeight: 32,
    fontWeight: FontWeights.bold,
    letterSpacing: -0.3,
  },
  h3: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: FontWeights.semibold,
    letterSpacing: -0.2,
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: FontWeights.regular,
    letterSpacing: 0,
  },
  bodyEmphasis: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: FontWeights.semibold,
    letterSpacing: 0,
  },
  caption: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: FontWeights.medium,
    letterSpacing: 0.2,
  },
  micro: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: FontWeights.semibold,
    letterSpacing: 0.5,
  },
  button: {
    fontSize: 16,
    lineHeight: 20,
    fontWeight: FontWeights.bold,
    letterSpacing: 0.5,
  },
  logo: {
    fontSize: 44,
    lineHeight: 48,
    fontWeight: FontWeights.heavy,
    letterSpacing: 8,
  },
} as const satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof Typography;
