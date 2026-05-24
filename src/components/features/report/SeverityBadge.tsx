import { StyleSheet, Text, View } from 'react-native';
import { Colors, Radius, SeverityScale, Spacing, Typography } from '@/constants';
import type { Severity } from '@/types';

interface SeverityBadgeProps {
  severity: Severity;
  showLabel?: boolean;
}

const LABELS: Record<Severity, string> = {
  1: 'Igienă minoră',
  2: 'Daună minoră',
  3: 'Impact pe învățare',
  4: 'Risc pentru sănătate',
  5: 'Urgență de siguranță',
};

export function SeverityBadge({ severity, showLabel = true }: SeverityBadgeProps) {
  const color = SeverityScale[severity - 1];
  return (
    <View style={styles.row}>
      <View style={[styles.badge, { backgroundColor: color, shadowColor: color }]}>
        <Text style={styles.number}>{severity}</Text>
      </View>
      {showLabel ? (
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>{LABELS[severity]}</Text>
          <Text style={styles.scale}>Severitate {severity}/5</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  badge: {
    width: 56,
    height: 56,
    borderRadius: Radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 14,
    elevation: 6,
  },
  number: {
    ...Typography.h1,
    color: Colors.textPrimary,
  },
  label: {
    ...Typography.h3,
    color: Colors.textPrimary,
  },
  scale: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
});
