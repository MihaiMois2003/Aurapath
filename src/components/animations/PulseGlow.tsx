import { useEffect } from 'react';
import { StyleSheet, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { Colors } from '@/constants';

interface PulseGlowProps {
  size: number;
  color?: string;
  intensity?: number;
  duration?: number;
  style?: ViewStyle;
  offsetY?: number;
}

export function PulseGlow({
  size,
  color = Colors.primary,
  intensity = 0.35,
  duration = 2800,
  style,
  offsetY = 0,
}: PulseGlowProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withRepeat(
      withTiming(1, { duration, easing: Easing.inOut(Easing.quad) }),
      -1,
      true,
    );
  }, [duration, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 0.85 + progress.value * 0.3 }],
    opacity: intensity * (0.55 + progress.value * 0.45),
  }));

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        styles.glow,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: color,
          marginTop: offsetY,
        },
        animatedStyle,
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  glow: {
    position: 'absolute',
  },
});
