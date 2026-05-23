import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { Colors, Easings, Typography } from '@/constants';

interface SparkScoreRevealProps {
  score: number;
  confidence: number;
}

function getScoreColor(score: number) {
  if (score >= 71) return Colors.success;
  if (score >= 41) return Colors.warning;
  return Colors.danger;
}

function getScoreLabel(score: number) {
  if (score >= 85) return 'Excepțional';
  if (score >= 71) return 'Bun';
  if (score >= 55) return 'În progres';
  if (score >= 41) return 'Necesită practică';
  return 'Continuă să exersezi';
}

export function SparkScoreReveal({ score, confidence }: SparkScoreRevealProps) {
  const [displayScore, setDisplayScore] = useState(0);
  const [displayConf, setDisplayConf] = useState(0);
  const scale = useSharedValue(0.6);
  const opacity = useSharedValue(0);
  const scoreColor = getScoreColor(score);

  const containerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  useEffect(() => {
    scale.value = withTiming(1, { duration: 700, easing: Easings.decelerate });
    opacity.value = withDelay(80, withTiming(1, { duration: 400 }));

    const DURATION_MS = 1100;
    const FPS = 60;
    const STEP_MS = 1000 / FPS;
    const steps = DURATION_MS / STEP_MS;
    let step = 0;

    const interval = setInterval(() => {
      step += 1;
      const progress = Math.min(step / steps, 1);
      setDisplayScore(Math.round(score * progress));
      setDisplayConf(Math.round(confidence * progress));
      if (step >= steps) clearInterval(interval);
    }, STEP_MS);

    return () => clearInterval(interval);
  }, [confidence, opacity, scale, score]);

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      <View style={[styles.ring, { borderColor: scoreColor }]}>
        <Text style={[styles.scoreNumber, { color: scoreColor }]}>{displayScore}</Text>
        <Text style={styles.outOf}>Spark Score</Text>
      </View>

      <Text style={[styles.label, { color: scoreColor }]}>{getScoreLabel(score)}</Text>

      <View style={styles.confRow}>
        <Text style={styles.confLabel}>Încredere vocală</Text>
        <Text style={[styles.confValue, { color: getScoreColor(confidence) }]}>
          {displayConf}%
        </Text>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    gap: 12,
  },
  ring: {
    width: 148,
    height: 148,
    borderRadius: 74,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  scoreNumber: {
    fontSize: 56,
    fontWeight: '800',
    letterSpacing: -3,
    lineHeight: 60,
  },
  outOf: {
    ...Typography.micro,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  label: {
    ...Typography.bodyEmphasis,
  },
  confRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  confLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  confValue: {
    ...Typography.caption,
    fontWeight: '700',
  },
});
