import { StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { Card } from '@/components/ui';
import { Colors, Spacing, Typography } from '@/constants';
import type { InterviewAnalysis } from '@/services/api';

interface FeedbackCardProps {
  analysis: InterviewAnalysis;
}

function BulletItem({ text, color, delay }: { text: string; color: string; delay: number }) {
  const opacity = useSharedValue(0);
  const translateX = useSharedValue(-12);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateX: translateX.value }],
  }));

  opacity.value = withDelay(delay, withTiming(1, { duration: 300 }));
  translateX.value = withDelay(delay, withTiming(0, { duration: 300 }));

  return (
    <Animated.View style={[styles.bullet, style]}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={styles.bulletText}>{text}</Text>
    </Animated.View>
  );
}

export function FeedbackCard({ analysis }: FeedbackCardProps) {
  return (
    <View style={styles.container}>
      <Card variant="glass" padding="lg">
        <Text style={styles.feedbackText}>{analysis.feedbackRomana}</Text>
      </Card>

      {analysis.strengths.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>✨ Puncte forte</Text>
          {analysis.strengths.map((s, i) => (
            <BulletItem key={i} text={s} color={Colors.success} delay={i * 80} />
          ))}
        </View>
      )}

      {analysis.improvements.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎯 Ce mai lucrezi</Text>
          {analysis.improvements.map((s, i) => (
            <BulletItem
              key={i}
              text={s}
              color={Colors.warning}
              delay={analysis.strengths.length * 80 + i * 80}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: Spacing.lg,
  },
  feedbackText: {
    ...Typography.body,
    color: Colors.textSecondary,
    lineHeight: 26,
  },
  section: {
    gap: Spacing.sm - 2,
  },
  sectionTitle: {
    ...Typography.bodyEmphasis,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  bullet: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 9,
    flexShrink: 0,
  },
  bulletText: {
    ...Typography.body,
    color: Colors.textSecondary,
    flex: 1,
  },
});
