import { type ReactNode, useEffect } from 'react';
import type { ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
} from 'react-native-reanimated';
import { Springs } from '@/constants';

interface SlideUpProps {
  children: ReactNode;
  delay?: number;
  from?: number;
  style?: ViewStyle;
}

export function SlideUp({ children, delay = 0, from = 40, style }: SlideUpProps) {
  const translateY = useSharedValue(from);
  const opacity = useSharedValue(0);

  useEffect(() => {
    translateY.value = withDelay(delay, withSpring(0, Springs.smooth));
    opacity.value = withDelay(delay, withSpring(1, Springs.gentle));
  }, [delay, opacity, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateY: translateY.value }],
  }));

  return <Animated.View style={[style, animatedStyle]}>{children}</Animated.View>;
}
