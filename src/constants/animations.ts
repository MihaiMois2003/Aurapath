import { Easing } from 'react-native-reanimated';

export const Springs = {
  gentle: { damping: 18, stiffness: 120, mass: 1 },
  smooth: { damping: 20, stiffness: 160, mass: 1 },
  bouncy: { damping: 12, stiffness: 180, mass: 1 },
  snappy: { damping: 22, stiffness: 240, mass: 0.9 },
} as const;

export const Timings = {
  fast: 180,
  medium: 320,
  slow: 600,
  cinematic: 1200,
} as const;

export const Easings = {
  standard: Easing.bezier(0.25, 0.1, 0.25, 1),
  decelerate: Easing.bezier(0, 0, 0.2, 1),
  accelerate: Easing.bezier(0.4, 0, 1, 1),
  emphasized: Easing.bezier(0.2, 0, 0, 1),
} as const;

export type SpringPreset = keyof typeof Springs;
export type TimingPreset = keyof typeof Timings;
