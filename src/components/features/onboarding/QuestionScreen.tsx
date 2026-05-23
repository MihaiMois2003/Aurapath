import { useEffect } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { Button, Container, FadeIn, Screen, SlideUp, Spacer } from '@/components';
import { Colors, Spacing, Typography } from '@/constants';
import { useOnboardingStore } from '@/store';
import { ActivityGrid, type ChipOption } from './ActivityGrid';
import { ProgressDots } from './ProgressDots';

interface QuestionScreenProps {
  stepIndex: number;
  storeKey: 'passions' | 'schoolSubjects' | 'freeTime' | 'values' | 'workStyle';
  title: string;
  subtitle: string;
  options: ChipOption[];
  minSelections?: number;
  nextRoute: string;
}

export function QuestionScreen({
  stepIndex,
  storeKey,
  title,
  subtitle,
  options,
  minSelections = 1,
  nextRoute,
}: QuestionScreenProps) {
  const router = useRouter();
  const selected = useOnboardingStore((s) => s[storeKey] as string[]);
  const toggle = useOnboardingStore((s) => s.toggle);
  const setStep = useOnboardingStore((s) => s.setStep);
  const totalSteps = useOnboardingStore((s) => s.totalSteps);

  useEffect(() => {
    setStep(stepIndex);
  }, [setStep, stepIndex]);

  const canContinue = selected.length >= minSelections;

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
          <Text style={styles.title}>{title}</Text>
        </SlideUp>
        <Spacer size="sm" />
        <FadeIn delay={260} translateY={8}>
          <Text style={styles.subtitle}>{subtitle}</Text>
        </FadeIn>
      </Container>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <SlideUp delay={380} from={24}>
          <ActivityGrid
            options={options}
            selected={selected}
            onToggle={(id) => toggle(storeKey, id)}
          />
        </SlideUp>
        <Spacer size="xxl" />
      </ScrollView>

      <View style={styles.footer}>
        <FadeIn delay={500} translateY={12}>
          <Text style={styles.helper}>
            {canContinue
              ? `${selected.length} ${selected.length === 1 ? 'selecție' : 'selecții'}`
              : `Alege cel puțin ${minSelections}`}
          </Text>
        </FadeIn>
        <Spacer size="sm" />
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
  header: {
    paddingTop: Spacing.lg,
  },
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
  footer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.xl,
  },
  helper: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});
