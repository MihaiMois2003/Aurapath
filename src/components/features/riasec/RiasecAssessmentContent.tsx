import { useCallback, useEffect, useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {
  Container,
  ProgressBar,
  Screen,
  Spacer,
} from '@/components';
import {
  Colors,
  RIASEC_COLORS,
  RIASEC_EMOJI,
  RIASEC_LIKERT,
  RIASEC_NAMES,
  RIASEC_QUESTIONS,
  Spacing,
  Typography,
} from '@/constants';
import { useRiasecStore } from '@/store';
import { LikertButton } from './LikertButton';

const ADVANCE_DELAY_MS = 280;

export function RiasecAssessmentContent() {
  const router = useRouter();
  const currentQuestion = useRiasecStore((s) => s.currentQuestion);
  const answers = useRiasecStore((s) => s.answers);
  const totalQuestions = useRiasecStore((s) => s.totalQuestions);
  const setAnswer = useRiasecStore((s) => s.setAnswer);
  const goToPrevious = useRiasecStore((s) => s.goToPrevious);
  const isComplete = useRiasecStore((s) => s.isComplete);
  const calculateProfile = useRiasecStore((s) => s.calculateProfile);

  const advanceTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const direction = useRef<1 | -1>(1);

  // Animation: each question slides in. Key off currentQuestion so it remounts.
  const offset = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    offset.value = direction.current * 32;
    opacity.value = 0;
    offset.value = withTiming(0, {
      duration: 260,
      easing: Easing.out(Easing.cubic),
    });
    opacity.value = withTiming(1, { duration: 260 });
  }, [currentQuestion, offset, opacity]);

  useEffect(() => {
    if (isComplete) {
      calculateProfile();
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      const t = setTimeout(() => {
        router.replace('/(onboarding)/riasec-results');
      }, 400);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [calculateProfile, isComplete, router]);

  useEffect(() => () => {
    if (advanceTimer.current) clearTimeout(advanceTimer.current);
  }, []);

  const cardStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateX: offset.value }],
  }));

  const question = RIASEC_QUESTIONS[currentQuestion];
  const accentColor = RIASEC_COLORS[question.dimension];
  const dimensionName = RIASEC_NAMES[question.dimension];
  const dimensionEmoji = RIASEC_EMOJI[question.dimension];
  const existingAnswer = answers.find(
    (a) => a.questionIndex === currentQuestion,
  );
  const progress = (currentQuestion + (existingAnswer ? 1 : 0)) / totalQuestions;

  const handleSelect = useCallback(
    (score: number) => {
      if (advanceTimer.current) clearTimeout(advanceTimer.current);
      void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setAnswer(currentQuestion, score);
      if (currentQuestion < totalQuestions - 1) {
        direction.current = 1;
        advanceTimer.current = setTimeout(() => {
          // store handles advance; trigger animation via key change
        }, ADVANCE_DELAY_MS);
      }
    },
    [currentQuestion, setAnswer, totalQuestions],
  );

  const handleBack = () => {
    if (currentQuestion === 0) {
      router.back();
      return;
    }
    void Haptics.selectionAsync();
    direction.current = -1;
    goToPrevious();
  };

  return (
    <Screen>
      <LinearGradient
        colors={[Colors.background, '#0E0E18', Colors.background]}
        style={StyleSheet.absoluteFill}
      />
      <View
        style={[styles.glowLayer, { backgroundColor: `${accentColor}10` }]}
        pointerEvents="none"
      />

      <Container horizontal="lg" style={styles.body}>
        <Spacer size="md" />
        <View style={styles.topRow}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Înapoi"
            onPress={handleBack}
            style={styles.backBtn}
          >
            <Ionicons
              name="chevron-back"
              size={22}
              color={Colors.textPrimary}
            />
          </Pressable>
          <Text style={styles.counter}>
            {currentQuestion + 1} / {totalQuestions}
          </Text>
          <View style={{ width: 44 }} />
        </View>

        <Spacer size="md" />
        <ProgressBar value={progress} height={6} />

        <Spacer size="lg" />
        <View style={[styles.dimensionPill, { backgroundColor: `${accentColor}24`, borderColor: accentColor }]}>
          <Text style={styles.dimensionEmoji}>{dimensionEmoji}</Text>
          <Text style={[styles.dimensionLabel, { color: accentColor }]}>
            {dimensionName}
          </Text>
        </View>

        <Spacer size="xl" />

        <Animated.View key={currentQuestion} style={[styles.questionWrap, cardStyle]}>
          <Text style={styles.questionPrompt}>
            Cât de mult ți-ar plăcea să faci asta?
          </Text>
          <Spacer size="md" />
          <Text style={styles.questionText}>{question.text}</Text>

          <Spacer size="xl" />

          <View style={styles.options}>
            {RIASEC_LIKERT.map((option) => (
              <LikertButton
                key={option.score}
                score={option.score}
                label={option.label}
                hint={option.hint}
                accentColor={accentColor}
                selected={existingAnswer?.score === option.score}
                onPress={() => handleSelect(option.score)}
              />
            ))}
          </View>
        </Animated.View>

        <Spacer size="lg" />
      </Container>
    </Screen>
  );
}

const styles = StyleSheet.create({
  glowLayer: { ...StyleSheet.absoluteFillObject },
  body: { flex: 1 },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  counter: {
    ...Typography.bodyEmphasis,
    color: Colors.textSecondary,
  },
  dimensionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs + 2,
    alignSelf: 'flex-start',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: 999,
    borderWidth: 1,
  },
  dimensionEmoji: { fontSize: 16 },
  dimensionLabel: {
    ...Typography.bodyEmphasis,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  questionWrap: {
    flex: 1,
  },
  questionPrompt: {
    ...Typography.caption,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  questionText: {
    ...Typography.h2,
    color: Colors.textPrimary,
  },
  options: {
    gap: Spacing.sm + 2,
  },
});
