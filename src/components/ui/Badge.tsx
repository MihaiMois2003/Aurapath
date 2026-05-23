import { StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { Colors, Radius, Spacing, Typography } from '@/constants';

interface BadgeProps {
  label: string;
  tone?: 'primary' | 'neutral' | 'success' | 'warning' | 'danger';
  style?: ViewStyle;
}

const TONE_STYLES = {
  primary: { bg: 'rgba(108, 99, 255, 0.16)', fg: Colors.primaryLight },
  neutral: { bg: Colors.glassFill, fg: Colors.textSecondary },
  success: { bg: 'rgba(74, 222, 128, 0.16)', fg: Colors.success },
  warning: { bg: 'rgba(251, 191, 36, 0.16)', fg: Colors.warning },
  danger: { bg: 'rgba(239, 68, 68, 0.16)', fg: Colors.danger },
} as const;

export function Badge({ label, tone = 'primary', style }: BadgeProps) {
  const tones = TONE_STYLES[tone];
  return (
    <View style={[styles.badge, { backgroundColor: tones.bg }, style]}>
      <Text style={[styles.label, { color: tones.fg }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: Spacing.xs,
    borderRadius: Radius.pill,
    alignSelf: 'flex-start',
  },
  label: {
    ...Typography.micro,
    textTransform: 'uppercase',
  },
});
