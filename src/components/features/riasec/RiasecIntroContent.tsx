import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Button,
  Container,
  FadeIn,
  PulseGlow,
  Screen,
  SlideUp,
  Spacer,
} from '@/components';
import {
  Colors,
  RIASEC_DIMENSIONS,
  RIASEC_NAMES,
  Spacing,
  Typography,
} from '@/constants';
import { useRiasecStore } from '@/store';
import { DimensionRing } from './DimensionRing';

export function RiasecIntroContent() {
  const router = useRouter();
  const reset = useRiasecStore((s) => s.reset);

  const handleStart = () => {
    reset();
    router.push('/(onboarding)/riasec-assessment');
  };

  return (
    <Screen>
      <LinearGradient
        colors={[Colors.background, '#0F0F1A', Colors.background]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.glow} pointerEvents="none">
        <PulseGlow size={360} intensity={0.2} />
        <PulseGlow
          size={180}
          color={Colors.accent}
          intensity={0.1}
          duration={3600}
        />
      </View>

      <Container horizontal="lg" style={styles.body}>
        <Spacer flex={1} />
        <FadeIn duration={500}>
          <Text style={styles.kicker}>Pasul următor</Text>
        </FadeIn>
        <Spacer size="sm" />
        <SlideUp delay={140} from={28}>
          <Text style={styles.title}>
            🧠 Acum mergem{'\n'}un pas mai departe
          </Text>
        </SlideUp>
        <Spacer size="md" />
        <FadeIn delay={320} translateY={12}>
          <Text style={styles.subtitle}>
            Urmează 24 de întrebări din chestionarul Holland RIASEC — metodologia
            standard internațională în consiliere vocațională. Nu există
            răspunsuri corecte sau greșite.
          </Text>
        </FadeIn>

        <Spacer size="xl" />

        <SlideUp delay={520} from={20}>
          <View style={styles.ringsRow}>
            {RIASEC_DIMENSIONS.map((dim) => (
              <DimensionRing key={dim} dimension={dim} size={48} />
            ))}
          </View>
        </SlideUp>
        <Spacer size="sm" />
        <FadeIn delay={720} translateY={8}>
          <Text style={styles.dimensionsLabel}>
            {RIASEC_DIMENSIONS.map((d) => RIASEC_NAMES[d]).join(' · ')}
          </Text>
        </FadeIn>

        <Spacer size="xl" />

        <FadeIn delay={860} translateY={6}>
          <Text style={styles.duration}>⏱ Durează aproximativ 3-4 minute</Text>
        </FadeIn>

        <Spacer flex={1} />

        <SlideUp delay={1000} from={24}>
          <Button label="Începe evaluarea" fullWidth onPress={handleStart} />
        </SlideUp>
        <Spacer size="lg" />
      </Container>
    </Screen>
  );
}

const styles = StyleSheet.create({
  glow: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: { flex: 1 },
  kicker: {
    ...Typography.micro,
    color: Colors.primaryLight,
    textTransform: 'uppercase',
  },
  title: {
    ...Typography.h1,
    color: Colors.textPrimary,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  ringsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: Spacing.sm + 2,
  },
  dimensionsLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
  },
  duration: {
    ...Typography.bodyEmphasis,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
