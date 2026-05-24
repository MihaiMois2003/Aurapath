import { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Colors, RIASEC_COLORS, Radius, Spacing, Springs, Typography } from '@/constants';
import type { RiasecDimension } from '@/types';

interface DominantCodeBadgeProps {
  dimensions: RiasecDimension[];
  delay?: number;
}

export function DominantCodeBadge({ dimensions, delay = 0 }: DominantCodeBadgeProps) {
  const scale = useSharedValue(0.8);
  const opacity = useSharedValue(0);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(1, { duration: 360 }));
    scale.value = withDelay(delay, withSpring(1, Springs.bouncy));
  }, [delay, opacity, scale]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ scale: scale.value }],
  }));

  if (dimensions.length === 0) return null;
  return (
    <Animated.View style={[styles.wrap, animatedStyle]}>
      <View style={styles.tiles}>
        {dimensions.map((dim) => (
          <View
            key={dim}
            style={[
              styles.tile,
              {
                backgroundColor: `${RIASEC_COLORS[dim]}22`,
                borderColor: RIASEC_COLORS[dim],
                shadowColor: RIASEC_COLORS[dim],
              },
            ]}
          >
            <Text style={styles.letter}>{dim}</Text>
          </View>
        ))}
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
  },
  tiles: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  tile: {
    width: 76,
    height: 76,
    borderRadius: Radius.xl,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.7,
    shadowRadius: 14,
    elevation: 10,
  },
  letter: {
    ...Typography.display,
    fontSize: 44,
    color: Colors.textPrimary,
  },
});
