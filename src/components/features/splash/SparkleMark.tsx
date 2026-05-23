import { useEffect } from 'react';
import { StyleSheet, Text, View, type ViewStyle } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { Colors } from '@/constants';

interface SparkleMarkProps {
  size?: number;
  style?: ViewStyle;
}

export function SparkleMark({ size = 56, style }: SparkleMarkProps) {
  const rotation = useSharedValue(0);
  const shimmer = useSharedValue(0);

  useEffect(() => {
    rotation.value = withRepeat(
      withTiming(360, { duration: 18000, easing: Easing.linear }),
      -1,
    );
    shimmer.value = withRepeat(
      withTiming(1, { duration: 2400, easing: Easing.inOut(Easing.quad) }),
      -1,
      true,
    );
  }, [rotation, shimmer]);

  const sparkleStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const shimmerStyle = useAnimatedStyle(() => ({
    opacity: 0.4 + shimmer.value * 0.6,
    transform: [{ scale: 0.95 + shimmer.value * 0.1 }],
  }));

  return (
    <View style={[styles.container, { width: size * 1.6, height: size * 1.6 }, style]}>
      <Animated.View style={[styles.spinner, sparkleStyle]}>
        <Text style={[styles.sparkle, { fontSize: size }]}>✦</Text>
      </Animated.View>
      <Animated.Text
        style={[styles.sparkleShadow, { fontSize: size }, shimmerStyle]}
        pointerEvents="none"
      >
        ✦
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  spinner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  sparkle: {
    color: Colors.textPrimary,
    textShadowColor: Colors.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 28,
  },
  sparkleShadow: {
    position: 'absolute',
    color: Colors.glow,
    textShadowColor: Colors.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 40,
  },
});
