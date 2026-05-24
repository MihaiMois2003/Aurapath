import { useCallback, useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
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
import {
  Colors,
  RIASEC_COLORS,
  RIASEC_DESCRIPTIONS,
  RIASEC_DIMENSIONS,
  RIASEC_NAMES,
  Spacing,
  Typography,
} from '@/constants';
import { generateRiasecPersonalityDescription } from '@/services/api';
import { riasecService } from '@/services/db';
import { useRiasecStore, useUserStore } from '@/store';
import { DominantCodeBadge } from './DominantCodeBadge';
import { RiasecBar } from './RiasecBar';
import { RiasecRadarChart } from './RiasecRadarChart';

export function RiasecResultsContent() {
  const router = useRouter();
  const profile = useRiasecStore((s) => s.profile);
  const isRetake = useRiasecStore((s) => s.isRetake);
  const calculateProfile = useRiasecStore((s) => s.calculateProfile);
  const session = useUserStore((s) => s.session);

  const [personalityText, setPersonalityText] = useState<string | null>(null);
  const [loadingText, setLoadingText] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!profile) calculateProfile();
  }, [calculateProfile, profile]);

  useEffect(() => {
    const t = setTimeout(() => {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }, 700);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!profile) return;
    setLoadingText(true);
    generateRiasecPersonalityDescription(profile)
      .then(setPersonalityText)
      .finally(() => setLoadingText(false));
  }, [profile]);

  const handleSave = useCallback(async () => {
    if (!profile || !session?.user || saving || saved) return;
    setSaving(true);
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const ok = await riasecService.saveProfile(
      session.user.id,
      profile,
      personalityText,
    );
    setSaving(false);
    if (ok) {
      setSaved(true);
      await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }
  }, [profile, session?.user, saving, saved, personalityText]);

  const handleContinue = useCallback(() => {
    if (isRetake) {
      router.replace('/(onboarding)/riasec-comparison');
    } else {
      router.replace('/(onboarding)/processing');
    }
  }, [isRetake, router]);

  const sortedDimensions = useMemo(() => {
    if (!profile) return [...RIASEC_DIMENSIONS];
    return [...RIASEC_DIMENSIONS].sort(
      (a, b) => profile.scores[b] - profile.scores[a],
    );
  }, [profile]);

  if (!profile) {
    return (
      <Screen>
        <View style={styles.loading}>
          <Text style={styles.kicker}>Calculăm rezultatele...</Text>
        </View>
      </Screen>
    );
  }

  const top = profile.dominantDimensions[0];
  const topColor = top ? RIASEC_COLORS[top] : Colors.primary;
  const dominantNames = profile.dominantDimensions
    .map((d) => RIASEC_NAMES[d])
    .join(' · ');

  return (
    <Screen>
      <LinearGradient
        colors={[Colors.background, '#0F0F1A', Colors.background]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.glowLayer} pointerEvents="none">
        <PulseGlow size={340} color={topColor} intensity={0.22} duration={2800} />
        <PulseGlow size={180} intensity={0.14} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Container horizontal="lg">
          <Spacer size="xl" />
          <FadeIn duration={400}>
            <Text style={styles.kicker}>Rezultatul tău</Text>
          </FadeIn>
          <Spacer size="xs" />
          <SlideUp delay={120} from={20}>
            <Text style={styles.title}>Profilul tău RIASEC</Text>
          </SlideUp>

          <Spacer size="lg" />

          <DominantCodeBadge dimensions={profile.dominantDimensions} delay={320} />
          <Spacer size="sm" />
          <FadeIn delay={780} translateY={8}>
            <Text style={styles.codeLabel}>Codul tău dominant</Text>
            <Text style={[styles.codeText, { color: topColor }]}>
              {profile.dominantCode}
            </Text>
          </FadeIn>
          <Spacer size="xs" />
          <FadeIn delay={900} translateY={8}>
            <Text style={styles.dominantNames}>{dominantNames}</Text>
          </FadeIn>

          <Spacer size="xl" />

          <SlideUp delay={960} from={24}>
            <View style={styles.radarContainer}>
              <RiasecRadarChart
                scores={profile.scores}
                size={260}
                delay={1100}
                showLabels
                dominantDimensions={profile.dominantDimensions}
              />
            </View>
          </SlideUp>

          <Spacer size="lg" />

          <SlideUp delay={1200} from={20}>
            <Card variant="solid" padding="lg" radius="xl" elevated>
              {loadingText ? (
                <View style={styles.textLoadingRow}>
                  <Text style={styles.textLoadingDot}>···</Text>
                  <Text style={styles.textLoading}>Se compune profilul tău...</Text>
                </View>
              ) : personalityText ? (
                <Text style={styles.personalityText}>{personalityText}</Text>
              ) : null}
            </Card>
          </SlideUp>

          <Spacer size="lg" />

          <SlideUp delay={1400} from={20}>
            <Card variant="solid" padding="lg" radius="xl" elevated>
              <View style={styles.bars}>
                {sortedDimensions.map((dim, idx) => (
                  <RiasecBar
                    key={dim}
                    dimension={dim}
                    value={profile.scores[dim]}
                    delay={1500 + idx * 130}
                    highlighted={profile.dominantDimensions.includes(dim)}
                  />
                ))}
              </View>
            </Card>
          </SlideUp>

          <Spacer size="lg" />

          {top ? (
            <SlideUp delay={2200} from={16}>
              <Card
                variant="solid"
                padding="lg"
                radius="lg"
                style={{ borderColor: topColor, borderWidth: 1 }}
              >
                <Text style={[styles.descriptionKicker, { color: topColor }]}>
                  Ce înseamnă să fii {RIASEC_NAMES[top]}
                </Text>
                <Spacer size="sm" />
                <Text style={styles.descriptionBody}>
                  {RIASEC_DESCRIPTIONS[top]}
                </Text>
              </Card>
            </SlideUp>
          ) : null}

          <Spacer size="xl" />

          <SlideUp delay={2400} from={20}>
            <View style={styles.buttonStack}>
              {session?.user ? (
                <Button
                  label={
                    saved
                      ? 'Profil salvat ✓'
                      : saving
                      ? 'Se salvează...'
                      : 'Salvează profilul'
                  }
                  variant={saved ? 'secondary' : 'primary'}
                  fullWidth
                  onPress={handleSave}
                />
              ) : null}
              <Spacer size="sm" />
              <Button
                label={
                  isRetake ? 'Compară cu profilul anterior' : 'Vezi carierele recomandate'
                }
                variant={session?.user && !saved ? 'secondary' : 'primary'}
                fullWidth
                onPress={handleContinue}
              />
            </View>
          </SlideUp>

          <Spacer size="xxxl" />
        </Container>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glowLayer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { paddingBottom: Spacing.xxxl },
  kicker: {
    ...Typography.micro,
    color: Colors.primaryLight,
    textTransform: 'uppercase',
  },
  title: {
    ...Typography.h1,
    color: Colors.textPrimary,
  },
  codeLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1.4,
    textAlign: 'center',
  },
  codeText: {
    ...Typography.display,
    textAlign: 'center',
    letterSpacing: 12,
  },
  dominantNames: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  radarContainer: {
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingVertical: Spacing.lg,
  },
  textLoadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    minHeight: 48,
    justifyContent: 'center',
  },
  textLoadingDot: {
    ...Typography.h3,
    color: Colors.primaryLight,
  },
  textLoading: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontStyle: 'italic',
  },
  personalityText: {
    ...Typography.body,
    color: Colors.textPrimary,
    lineHeight: 26,
    fontStyle: 'italic',
  },
  bars: { gap: Spacing.xs + 2 },
  descriptionKicker: {
    ...Typography.micro,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  descriptionBody: {
    ...Typography.body,
    color: Colors.textPrimary,
  },
  buttonStack: {},
});
