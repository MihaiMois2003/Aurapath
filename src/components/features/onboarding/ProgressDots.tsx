import { useEffect } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Colors, Radius, Spacing, Springs } from '@/constants';

interface ProgressDotsProps {
  total: number;
  current: number;
  style?: ViewStyle;
}

export function ProgressDots({ total, current, style }: ProgressDotsProps) {
  return (
    <View style={[styles.row, style]}>
      {Array.from({ length: total }).map((_, idx) => (
        <Dot key={idx} active={idx <= current} current={idx === current} />
      ))}
    </View>
  );
}

interface DotProps {
  active: boolean;
  current: boolean;
}

function Dot({ active, current }: DotProps) {
  const width = useSharedValue(8);
  const opacity = useSharedValue(0.4);

  useEffect(() => {
    width.value = withSpring(current ? 28 : 8, Springs.smooth);
    opacity.value = withTiming(active ? 1 : 0.3, { duration: 220 });
  }, [active, current, opacity, width]);

  const animatedStyle = useAnimatedStyle(() => ({
    width: width.value,
    opacity: opacity.value,
    backgroundColor: active ? Colors.primary : Colors.cardBorder,
  }));

  return <Animated.View style={[styles.dot, animatedStyle]} />;
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 2,
    alignSelf: 'center',
  },
  dot: {
    height: 8,
    borderRadius: Radius.pill,
  },
});
