import { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Button,
  Container,
  FadeIn,
  Screen,
  SlideUp,
  Spacer,
} from '@/components';
import { Colors, Spacing, Typography } from '@/constants';
import { useOnboardingStore } from '@/store';
import type { WorkStyle } from '@/types';
import { ProgressDots } from './ProgressDots';
import { WORK_STYLE_OPTIONS } from './questionOptions';
import { WorkStyleCard } from './WorkStyleCard';

interface WorkStyleScreenProps {
  nextRoute: string;
  stepIndex: number;
}

export function WorkStyleScreen({ stepIndex, nextRoute }: WorkStyleScreenProps) {
  const router = useRouter();
  const selected = useOnboardingStore((s) => s.workStyle);
  const setWorkStyle = useOnboardingStore((s) => s.setWorkStyle);
  const setStep = useOnboardingStore((s) => s.setStep);
  const totalSteps = useOnboardingStore((s) => s.totalSteps);

  useEffect(() => {
    setStep(stepIndex);
  }, [setStep, stepIndex]);

  const toggle = (id: WorkStyle) => {
    const exists = selected.includes(id);
    const next = exists ? selected.filter((s) => s !== id) : [...selected, id];
    setWorkStyle(next);
  };

  const canContinue = selected.length >= 1;

  return (
    <Screen>
      <Container style={styles.header} horizontal="lg">
        <Spacer size="md" />
        <ProgressDots total={totalSteps} current={stepIndex} />
        <Spacer size="xl" />
        <FadeIn duration={500}>
          <Text style={styles.stepLabel}>
            Pasul {stepIndex + 1} din {totalSteps}
          </Text>
        </FadeIn>
        <Spacer size="sm" />
        <SlideUp delay={120} from={16}>
          <Text style={styles.title}>Cum preferi să lucrezi?</Text>
        </SlideUp>
        <Spacer size="sm" />
        <FadeIn delay={260} translateY={8}>
          <Text style={styles.subtitle}>
            Stilul tău natural. Poți alege mai multe variante.
          </Text>
        </FadeIn>
      </Container>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.cards}>
          {WORK_STYLE_OPTIONS.map((option, idx) => (
            <SlideUp key={option.id} delay={360 + idx * 80} from={20}>
              <WorkStyleCard
                emoji={option.emoji}
                title={option.title}
                description={option.description}
                selected={selected.includes(option.id)}
                onPress={() => toggle(option.id)}
              />
            </SlideUp>
          ))}
        </View>
        <Spacer size="xxl" />
      </ScrollView>

      <View style={styles.footer}>
        <Button
          label="Continuă"
          fullWidth
          disabled={!canContinue}
          onPress={() => router.push(nextRoute as never)}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: { paddingTop: Spacing.lg },
  stepLabel: {
    ...Typography.micro,
    color: Colors.primaryLight,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  title: {
    ...Typography.h1,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  scroll: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  cards: { gap: Spacing.sm + 4 },
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
});
