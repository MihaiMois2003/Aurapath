import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { Screen } from '@/components/layout';
import { FadeIn, PulseGlow, SlideUp } from '@/components/animations';
import { Button, Divider } from '@/components/ui';
import { SparkleMark } from '@/components/features/splash';
import { Colors, Spacing, Typography } from '@/constants';

export default function SplashScreen() {
  const router = useRouter();

  return (
    <Screen withSafeArea={false}>
      <LinearGradient
        colors={[Colors.background, '#10101A', Colors.background]}
        locations={[0, 0.55, 1]}
        style={StyleSheet.absoluteFill}
      />

      <View style={styles.glowLayer} pointerEvents="none">
        <PulseGlow
          size={420}
          color={Colors.primary}
          intensity={0.22}
          duration={3200}
        />
        <PulseGlow
          size={280}
          color={Colors.accent}
          intensity={0.14}
          duration={4200}
          offsetY={120}
        />
        <PulseGlow
          size={180}
          color={Colors.glow}
          intensity={0.35}
          duration={2400}
        />
      </View>

      <View style={styles.content}>
        <View style={styles.brand}>
          <FadeIn delay={120} duration={900}>
            <SparkleMark size={64} />
          </FadeIn>

          <SlideUp delay={420} from={24}>
            <Text style={styles.logo}>SPARKED</Text>
          </SlideUp>

          <FadeIn delay={700} duration={700} translateY={8}>
            <Divider width={72} thickness={2} />
          </FadeIn>

          <SlideUp delay={820} from={20}>
            <Text style={styles.tagline}>Descoperă cine poți fi.</Text>
          </SlideUp>
        </View>

        <View style={styles.actions}>
          <SlideUp delay={1280} from={32}>
            <Button
              label="Începe"
              size="lg"
              fullWidth
              onPress={() => router.push('/auth')}
              accessibilityLabel="Începe descoperirea carierei tale"
            />
          </SlideUp>

          <FadeIn delay={1600} duration={700} translateY={6}>
            <Text style={styles.subtleText}>
              Prima aplicație din România{'\n'}care te cunoaște cu adevărat
            </Text>
          </FadeIn>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  glowLayer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xxxl * 2,
    paddingBottom: Spacing.xxl + Spacing.lg,
  },
  brand: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.lg,
  },
  logo: {
    ...Typography.logo,
    color: Colors.textPrimary,
    textShadowColor: 'rgba(108, 99, 255, 0.45)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 24,
  },
  tagline: {
    ...Typography.h3,
    color: Colors.textSecondary,
    textAlign: 'center',
    fontWeight: '400',
  },
  actions: {
    alignItems: 'center',
    gap: Spacing.lg,
  },
  subtleText: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
    lineHeight: 18,
  },
});
