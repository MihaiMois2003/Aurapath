import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import {
  Colors,
  RIASEC_COLORS,
  RIASEC_NAMES,
  Radius,
  Spacing,
  Springs,
  Typography,
} from '@/constants';
import type { RiasecDimension } from '@/types';

interface RiasecBarProps {
  dimension: RiasecDimension;
  value: number;
  delay?: number;
  highlighted?: boolean;
}

export function RiasecBar({
  dimension,
  value,
  delay = 0,
  highlighted = false,
}: RiasecBarProps) {
  const fill = useSharedValue(0);
  const opacity = useSharedValue(0);
  const color = RIASEC_COLORS[dimension];

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(1, { duration: 320 }));
    fill.value = withDelay(
      delay + 80,
      withSpring(value / 100, Springs.smooth),
    );
  }, [delay, fill, opacity, value]);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  const fillStyle = useAnimatedStyle(() => ({
    width: `${fill.value * 100}%`,
  }));

  const numberStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View style={[styles.row, containerStyle]}>
      <View style={styles.leftCol}>
        <View
          style={[
            styles.letterBadge,
            {
              backgroundColor: `${color}24`,
              borderColor: color,
              shadowColor: color,
            },
          ]}
        >
          <Text style={styles.letterText}>{dimension}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.dimensionName}>{RIASEC_NAMES[dimension]}</Text>
          {highlighted ? (
            <Text style={[styles.tag, { color }]}>Dominant</Text>
          ) : null}
        </View>
      </View>

      <View style={styles.barCol}>
        <View style={styles.track}>
          <Animated.View
            style={[
              styles.fill,
              { backgroundColor: color, shadowColor: color },
              fillStyle,
            ]}
          />
        </View>
      </View>

      <Animated.Text style={[styles.value, numberStyle, { color }]}>
        {value}
      </Animated.Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    paddingVertical: Spacing.xs + 2,
  },
  leftCol: {
    width: 140,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  letterBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 3,
  },
  letterText: {
    ...Typography.bodyEmphasis,
    color: Colors.textPrimary,
  },
  dimensionName: {
    ...Typography.bodyEmphasis,
    color: Colors.textPrimary,
  },
  tag: {
    ...Typography.micro,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  barCol: {
    flex: 1,
  },
  track: {
    height: 10,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: Radius.pill,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: Radius.pill,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 8,
  },
  value: {
    ...Typography.h3,
    width: 44,
    textAlign: 'right',
  },
});
