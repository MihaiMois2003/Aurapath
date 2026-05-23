import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Button,
  Card,
  Container,
  FadeIn,
  PulseGlow,
  Screen,
  SlideUp,
  Spacer,
} from '@/components';
import { Colors, Spacing, Typography } from '@/constants';

const FEATURES = [
  {
    emoji: '✦',
    title: 'Răspunsuri sincere',
    description: 'Nu există variante greșite — alege ce te reprezintă.',
  },
  {
    emoji: '⚡',
    title: 'Sub 2 minute',
    description: '5 întrebări scurte care construiesc profilul tău.',
  },
  {
    emoji: '🧭',
    title: 'Cariere recomandate',
    description: 'Algoritmul nostru descoperă variante la care nu te-ai gândit.',
  },
] as const;

export function IntroContent() {
  const router = useRouter();

  return (
    <Screen>
      <LinearGradient
        colors={[Colors.background, '#0F0F1A', Colors.background]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.glow} pointerEvents="none">
        <PulseGlow size={320} intensity={0.18} />
      </View>

      <Container horizontal="lg" style={styles.body}>
        <Spacer size="xxl" />
        <FadeIn duration={500}>
          <Text style={styles.kicker}>Următorul pas</Text>
        </FadeIn>
        <Spacer size="sm" />
        <SlideUp delay={140} from={22}>
          <Text style={styles.title}>Hai să te{'\n'}cunoaștem.</Text>
        </SlideUp>
        <Spacer size="md" />
        <FadeIn delay={280} translateY={10}>
          <Text style={styles.subtitle}>
            Cinci întrebări care ne ajută să descoperim carierele potrivite pentru tine.
          </Text>
        </FadeIn>

        <Spacer size="xl" />

        <View style={styles.features}>
          {FEATURES.map((feature, idx) => (
            <SlideUp key={feature.title} delay={420 + idx * 130} from={24}>
              <Card variant="solid" padding="md" radius="lg">
                <View style={styles.featureRow}>
                  <Text style={styles.featureEmoji}>{feature.emoji}</Text>
                  <View style={styles.featureText}>
                    <Text style={styles.featureTitle}>{feature.title}</Text>
                    <Text style={styles.featureDescription}>
                      {feature.description}
                    </Text>
                  </View>
                </View>
              </Card>
            </SlideUp>
          ))}
        </View>

        <Spacer flex={1} />

        <SlideUp delay={880} from={20}>
          <Button
            label="Începe testul"
            fullWidth
            onPress={() => router.push('/(onboarding)/question-1')}
          />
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
    paddingTop: Spacing.xxxl,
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
  features: {
    gap: Spacing.sm + 4,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  featureEmoji: {
    fontSize: 28,
  },
  featureText: { flex: 1, gap: 2 },
  featureTitle: {
    ...Typography.bodyEmphasis,
    color: Colors.textPrimary,
  },
  featureDescription: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
});
