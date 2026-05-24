import { StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { RIASEC_COLORS } from '@/constants';
import { Colors, Typography } from '@/constants';
import type { RiasecDimension } from '@/types';

interface DimensionRingProps {
  dimension: RiasecDimension;
  size?: number;
  style?: ViewStyle;
}

export function DimensionRing({
  dimension,
  size = 44,
  style,
}: DimensionRingProps) {
  const color = RIASEC_COLORS[dimension];
  return (
    <View
      style={[
        styles.ring,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: `${color}24`,
          borderColor: color,
          shadowColor: color,
        },
        style,
      ]}
    >
      <Text style={[styles.letter, { color: Colors.textPrimary }]}>
        {dimension}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ring: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 10,
    elevation: 4,
  },
  letter: {
    ...Typography.bodyEmphasis,
  },
});
