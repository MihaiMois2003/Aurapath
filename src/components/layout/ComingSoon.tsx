import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Badge, Card, Container, FadeIn, PulseGlow, SlideUp, Spacer } from '@/components';
import { Colors, Spacing, Typography } from '@/constants';
import { Screen } from './Screen';

interface ComingSoonProps {
  emoji: string;
  title: string;
  description: string;
  features: string[];
}

export function ComingSoon({
  emoji,
  title,
  description,
  features,
}: ComingSoonProps) {
  return (
    <Screen>
      <LinearGradient
        colors={[Colors.background, '#0E0E18', Colors.background]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.glow} pointerEvents="none">
        <PulseGlow size={300} intensity={0.16} />
      </View>

      <Container horizontal="lg" style={styles.body}>
        <Spacer flex={1} />
        <FadeIn duration={500}>
          <Text style={styles.emoji}>{emoji}</Text>
        </FadeIn>
        <Spacer size="lg" />
        <SlideUp delay={140} from={20}>
          <Text style={styles.title}>{title}</Text>
        </SlideUp>
        <Spacer size="sm" />
        <FadeIn delay={260} translateY={8}>
          <Text style={styles.description}>{description}</Text>
        </FadeIn>
        <Spacer size="xl" />

        <SlideUp delay={420} from={24}>
          <Card variant="glass" padding="lg" radius="xl">
            <View style={styles.headerRow}>
              <Badge label="În curând" tone="primary" />
            </View>
            <Spacer size="md" />
            <View style={{ gap: Spacing.sm + 2 }}>
              {features.map((feature) => (
                <View key={feature} style={styles.featureRow}>
                  <View style={styles.bullet} />
                  <Text style={styles.featureText}>{feature}</Text>
                </View>
              ))}
            </View>
          </Card>
        </SlideUp>

        <Spacer flex={1} />
        <Spacer size="xxxl" />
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
  emoji: {
    fontSize: 64,
    textAlign: 'center',
  },
  title: {
    ...Typography.h1,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  description: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  headerRow: { flexDirection: 'row' },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm + 2,
  },
  bullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.primaryLight,
  },
  featureText: {
    ...Typography.body,
    color: Colors.textSecondary,
    flex: 1,
  },
});
