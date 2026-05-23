import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import {
  Container,
  FadeIn,
  PulseGlow,
  Screen,
  Spacer,
} from '@/components';
import { Colors, Spacing, Typography } from '@/constants';
import { useUserStore } from '@/store';

const STAGES = [
  'Analizez pasiunile tale...',
  'Construiesc profilul tău unic...',
  'Caut cariere care îți seamănă...',
  'Pregătesc Career Compass-ul...',
] as const;

export function ProcessingContent() {
  const router = useRouter();
  const completeOnboarding = useUserStore((s) => s.completeOnboarding);
  const [stageIdx, setStageIdx] = useState(0);
  const spin = useSharedValue(0);
  const pulse = useSharedValue(0);

  useEffect(() => {
    spin.value = withRepeat(
      withTiming(360, { duration: 2400, easing: Easing.linear }),
      -1,
    );
    pulse.value = withRepeat(
      withTiming(1, { duration: 1600, easing: Easing.inOut(Easing.quad) }),
      -1,
      true,
    );
  }, [pulse, spin]);

  useEffect(() => {
    const totalDuration = 4400;
    const perStage = totalDuration / STAGES.length;
    const timers = STAGES.map((_, idx) =>
      setTimeout(() => {
        setStageIdx(idx);
        void Haptics.selectionAsync();
      }, idx * perStage),
    );
    const done = setTimeout(() => {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      completeOnboarding();
      router.replace('/(main)/home');
    }, totalDuration + 200);
    return () => {
      timers.forEach(clearTimeout);
      clearTimeout(done);
    };
  }, [completeOnboarding, router]);

  const spinStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${spin.value}deg` }],
  }));

  const pulseStyle = useAnimatedStyle(() => ({
    opacity: 0.6 + pulse.value * 0.4,
    transform: [{ scale: 0.9 + pulse.value * 0.15 }],
  }));

  return (
    <Screen>
      <LinearGradient
        colors={[Colors.background, '#0E0E18', Colors.background]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.glow} pointerEvents="none">
        <PulseGlow size={420} intensity={0.28} duration={2400} />
        <PulseGlow size={220} color={Colors.accent} intensity={0.14} />
      </View>

      <Container horizontal="lg" style={styles.body}>
        <Spacer flex={1} />
        <View style={styles.center}>
          <Animated.View style={[styles.orbit, spinStyle]}>
            <View style={[styles.satellite, styles.s1]} />
            <View style={[styles.satellite, styles.s2]} />
            <View style={[styles.satellite, styles.s3]} />
          </Animated.View>
          <Animated.Text style={[styles.spark, pulseStyle]}>✦</Animated.Text>
        </View>

        <Spacer size="xxl" />

        <FadeIn key={stageIdx} duration={420} translateY={8}>
          <Text style={styles.stage}>{STAGES[stageIdx]}</Text>
        </FadeIn>
        <Spacer size="sm" />
        <Text style={styles.hint}>
          Sparked învață ce te face unic
        </Text>

        <Spacer flex={1} />
      </Container>
    </Screen>
  );
}

const ORBIT_SIZE = 180;
const SATELLITE = 12;

const styles = StyleSheet.create({
  glow: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { flex: 1, alignItems: 'center' },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    width: ORBIT_SIZE,
    height: ORBIT_SIZE,
  },
  orbit: {
    width: ORBIT_SIZE,
    height: ORBIT_SIZE,
    borderRadius: ORBIT_SIZE / 2,
    borderWidth: 1,
    borderColor: 'rgba(108, 99, 255, 0.25)',
    position: 'absolute',
  },
  satellite: {
    width: SATELLITE,
    height: SATELLITE,
    borderRadius: SATELLITE / 2,
    backgroundColor: Colors.primaryLight,
    position: 'absolute',
    shadowColor: Colors.primary,
    shadowOpacity: 0.8,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 0 },
  },
  s1: { top: -SATELLITE / 2, left: ORBIT_SIZE / 2 - SATELLITE / 2 },
  s2: {
    bottom: ORBIT_SIZE / 4,
    right: -SATELLITE / 2,
    backgroundColor: Colors.accent,
  },
  s3: {
    bottom: -SATELLITE / 2,
    left: ORBIT_SIZE / 3,
    backgroundColor: Colors.glow,
  },
  spark: {
    fontSize: 56,
    color: Colors.textPrimary,
    textShadowColor: Colors.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 32,
  },
  stage: {
    ...Typography.h3,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  hint: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});
