import { useEffect, useState } from 'react';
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
  RIASEC_NAMES,
  Spacing,
  Typography,
} from '@/constants';
import { generateRiasecComparisonDescription } from '@/services/api';
import { useRiasecStore } from '@/store';
import { RiasecRadarChart } from './RiasecRadarChart';

export function RiasecComparisonContent() {
  const router = useRouter();
  const profile = useRiasecStore((s) => s.profile);
  const previousProfile = useRiasecStore((s) => s.previousProfile);

  const [comparisonText, setComparisonText] = useState<string | null>(null);
  const [loadingText, setLoadingText] = useState(false);

  useEffect(() => {
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, []);

  useEffect(() => {
    if (!previousProfile || !profile) return;
    setLoadingText(true);
    generateRiasecComparisonDescription(previousProfile, profile)
      .then(setComparisonText)
      .finally(() => setLoadingText(false));
  }, [previousProfile, profile]);

  const handleContinue = () => {
    router.replace('/(main)/home');
  };

  if (!profile || !previousProfile) {
    return (
      <Screen>
        <View style={styles.loading}>
          <Text style={styles.kicker}>Comparație indisponibilă</Text>
          <Spacer size="md" />
          <Button label="Mergi acasă" fullWidth onPress={handleContinue} />
        </View>
      </Screen>
    );
  }

  const prevTop = previousProfile.dominantDimensions[0];
  const currTop = profile.dominantDimensions[0];
  const prevColor = prevTop ? RIASEC_COLORS[prevTop] : Colors.primary;
  const currColor = currTop ? RIASEC_COLORS[currTop] : Colors.primary;

  return (
    <Screen>
      <LinearGradient
        colors={[Colors.background, '#0F0F1A', Colors.background]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.glowLayer} pointerEvents="none">
        <PulseGlow size={300} color={currColor} intensity={0.18} duration={2600} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Container horizontal="lg">
          <Spacer size="xl" />
          <FadeIn duration={400}>
            <Text style={styles.kicker}>Evoluția ta</Text>
          </FadeIn>
          <Spacer size="xs" />
          <SlideUp delay={120} from={20}>
            <Text style={styles.title}>Profilul tău anterior vs acum</Text>
          </SlideUp>

          <Spacer size="xl" />

          <SlideUp delay={400} from={20}>
            <Card variant="solid" padding="lg" radius="xl" elevated>
              <View style={styles.chartsRow}>
                <View style={styles.chartColumn}>
                  <Text style={[styles.chartLabel, { color: Colors.textMuted }]}>
                    Înainte
                  </Text>
                  <Spacer size="sm" />
                  <RiasecRadarChart
                    scores={previousProfile.scores}
                    size={148}
                    delay={600}
                    showLabels
                    dominantDimensions={previousProfile.dominantDimensions}
                    overlayColor={prevColor}
                  />
                  <Spacer size="sm" />
                  <View
                    style={[
                      styles.codeBadge,
                      { borderColor: prevColor, shadowColor: prevColor },
                    ]}
                  >
                    <Text style={[styles.codeText, { color: prevColor }]}>
                      {previousProfile.dominantCode}
                    </Text>
                  </View>
                  <Text style={styles.codeNames}>
                    {previousProfile.dominantDimensions
                      .map((d) => RIASEC_NAMES[d])
                      .join(' · ')}
                  </Text>
                </View>

                <View style={styles.dividerV} />

                <View style={styles.chartColumn}>
                  <Text style={[styles.chartLabel, { color: Colors.primaryLight }]}>
                    Acum
                  </Text>
                  <Spacer size="sm" />
                  <RiasecRadarChart
                    scores={profile.scores}
                    size={148}
                    delay={700}
                    showLabels
                    dominantDimensions={profile.dominantDimensions}
                    overlayColor={currColor}
                  />
                  <Spacer size="sm" />
                  <View
                    style={[
                      styles.codeBadge,
                      { borderColor: currColor, shadowColor: currColor },
                    ]}
                  >
                    <Text style={[styles.codeText, { color: currColor }]}>
                      {profile.dominantCode}
                    </Text>
                  </View>
                  <Text style={styles.codeNames}>
                    {profile.dominantDimensions
                      .map((d) => RIASEC_NAMES[d])
                      .join(' · ')}
                  </Text>
                </View>
              </View>
            </Card>
          </SlideUp>

          <Spacer size="lg" />

          <SlideUp delay={900} from={20}>
            <Card variant="solid" padding="lg" radius="xl" elevated>
              <Text style={styles.analysisKicker}>Ce înseamnă</Text>
              <Spacer size="sm" />
              {loadingText ? (
                <View style={styles.loadingRow}>
                  <Text style={styles.loadingDots}>···</Text>
                  <Text style={styles.loadingLabel}>Se analizează evoluția ta...</Text>
                </View>
              ) : comparisonText ? (
                <Text style={styles.comparisonText}>{comparisonText}</Text>
              ) : null}
            </Card>
          </SlideUp>

          <Spacer size="xl" />

          <SlideUp delay={1200} from={20}>
            <Button
              label="Mergi la carierele tale"
              fullWidth
              onPress={handleContinue}
            />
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
    padding: Spacing.lg,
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
  chartsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.md,
  },
  chartColumn: {
    flex: 1,
    alignItems: 'center',
  },
  chartLabel: {
    ...Typography.caption,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  codeBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: 12,
    borderWidth: 1.5,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
    elevation: 4,
    alignItems: 'center',
  },
  codeText: {
    ...Typography.h3,
    letterSpacing: 4,
  },
  codeNames: {
    ...Typography.micro,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 4,
  },
  dividerV: {
    width: 1,
    alignSelf: 'stretch',
    backgroundColor: Colors.cardBorder,
    marginTop: 28,
  },
  analysisKicker: {
    ...Typography.micro,
    color: Colors.primaryLight,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  loadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    minHeight: 44,
    justifyContent: 'center',
  },
  loadingDots: {
    ...Typography.h3,
    color: Colors.primaryLight,
  },
  loadingLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontStyle: 'italic',
  },
  comparisonText: {
    ...Typography.body,
    color: Colors.textPrimary,
    lineHeight: 26,
  },
});
