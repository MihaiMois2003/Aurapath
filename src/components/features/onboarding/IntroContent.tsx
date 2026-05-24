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
import { Colors, Spacing, Typography } from '@/constants';

export function IntroContent() {
  const router = useRouter();

  return (
    <Screen>
      <LinearGradient
        colors={[Colors.background, '#0F0F1A', Colors.background]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.glow} pointerEvents="none">
        <PulseGlow size={360} intensity={0.2} />
        <PulseGlow size={180} color={Colors.accent} intensity={0.1} duration={3600} />
      </View>

      <Container horizontal="lg" style={styles.body}>
        <Spacer flex={1} />
        <FadeIn duration={500}>
          <Text style={styles.kicker}>Începem aici</Text>
        </FadeIn>
        <Spacer size="sm" />
        <SlideUp delay={140} from={28}>
          <Text style={styles.title}>
            Înainte să îți spunem{'\n'}cine ai putea fi,{'\n'}
            vrem să te cunoaștem.
          </Text>
        </SlideUp>
        <Spacer size="md" />
        <FadeIn delay={320} translateY={14}>
          <Text style={styles.highlight}>Nu notele tale.{'\n'}Pe tine.</Text>
        </FadeIn>
        <Spacer size="xl" />
        <FadeIn delay={520} translateY={10}>
          <Text style={styles.subtitle}>
            5 întrebări scurte. Niciun răspuns greșit. Doar pasiunile, valorile și ritmul tău.
          </Text>
        </FadeIn>
        <Spacer flex={1} />
        <SlideUp delay={780} from={24}>
          <Button
            label="Hai să începem"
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
  highlight: {
    ...Typography.h2,
    color: Colors.primaryLight,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
});
