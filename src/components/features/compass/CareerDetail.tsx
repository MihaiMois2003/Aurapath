import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Badge,
  Card,
  Divider,
  IconButton,
  Spacer,
} from '@/components';
import Ionicons from '@expo/vector-icons/Ionicons';
import {
  Colors,
  RIASEC_COLORS,
  RIASEC_DIMENSIONS,
  RIASEC_NAMES,
  Radius,
  Spacing,
  Typography,
} from '@/constants';
import { useRiasecStore } from '@/store';
import type { CareerCard, RiasecScore } from '@/types';
import { RiasecRadarChart } from '@/components/features/riasec';

interface CareerDetailProps {
  card: CareerCard;
  onClose: () => void;
}

const OUTLOOK_LABEL: Record<NonNullable<CareerCard['growthOutlook']>, string> = {
  low: 'Cerere stabilă',
  medium: 'Cerere medie',
  high: 'Cerere ridicată',
  explosive: 'Cerere explozivă',
};

function buildIdealProfile(card: CareerCard): RiasecScore {
  const ideal: RiasecScore = { R: 15, I: 15, A: 15, S: 15, E: 15, C: 15 };
  const weights = [90, 75, 60];
  (card.riasecDimensions ?? []).slice(0, 3).forEach((dim, i) => {
    ideal[dim] = weights[i] ?? 60;
  });
  return ideal;
}

function computeCompatibility(userScores: RiasecScore, ideal: RiasecScore): number {
  let total = 0;
  for (const dim of RIASEC_DIMENSIONS) {
    const diff = Math.abs(userScores[dim] - ideal[dim]) / 100;
    total += 1 - diff;
  }
  return Math.round((total / RIASEC_DIMENSIONS.length) * 100);
}

function getCompatibilityColor(pct: number): string {
  if (pct >= 80) return Colors.success;
  if (pct >= 60) return '#FFB74D';
  return Colors.accent;
}

export function CareerDetail({ card, onClose }: CareerDetailProps) {
  const userProfile = useRiasecStore((s) => s.profile);

  const idealProfile = useMemo(() => buildIdealProfile(card), [card]);

  const compatibility = useMemo(() => {
    if (!userProfile) return null;
    return computeCompatibility(userProfile.scores, idealProfile);
  }, [userProfile, idealProfile]);

  const compatColor = compatibility != null ? getCompatibilityColor(compatibility) : Colors.primary;

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <LinearGradient
          colors={card.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.heroOverlay} />
        <IconButton
          icon={<Ionicons name="close" size={20} color={Colors.textPrimary} />}
          accessibilityLabel="Închide"
          onPress={onClose}
          style={styles.closeBtn}
        />
        <View style={styles.heroContent}>
          <Text style={styles.heroEmoji}>{card.emoji}</Text>
          <Text style={styles.heroTitle}>{card.title}</Text>
          <Text style={styles.heroTagline}>{card.tagline}</Text>
          <View style={styles.heroBadges}>
            <Badge label={`${card.matchScore}% match`} tone="primary" />
            {card.growthOutlook ? (
              <Badge label={OUTLOOK_LABEL[card.growthOutlook]} tone="neutral" />
            ) : null}
            {card.averageSalaryRon ? (
              <Badge
                label={`~${card.averageSalaryRon} RON/lună`}
                tone="success"
              />
            ) : null}
          </View>
          {(card.riasecDimensions ?? []).length > 0 ? (
            <View style={styles.riasecBadges}>
              {(card.riasecDimensions ?? []).slice(0, 3).map((dim) => (
                <View
                  key={dim}
                  style={[
                    styles.riasecBadge,
                    {
                      backgroundColor: `${RIASEC_COLORS[dim]}33`,
                      borderColor: RIASEC_COLORS[dim],
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.riasecBadgeText,
                      { color: RIASEC_COLORS[dim] },
                    ]}
                  >
                    {dim} · {RIASEC_NAMES[dim]}
                  </Text>
                </View>
              ))}
            </View>
          ) : null}
        </View>
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.body}>{card.description}</Text>

        {card.whyYou ? (
          <>
            <Spacer size="md" />
            <View
              style={[
                styles.whyYouCard,
                { borderColor: compatColor },
              ]}
            >
              <Text style={[styles.sectionLabel, { color: compatColor }]}>
                De ce tu?
              </Text>
              <Spacer size="xs" />
              <Text style={styles.whyYouText}>{card.whyYou}</Text>
            </View>
          </>
        ) : null}

        {userProfile && (card.riasecDimensions ?? []).length > 0 ? (
          <>
            <Spacer size="lg" />
            <Text style={styles.sectionLabel}>Compatibilitate RIASEC</Text>
            <Spacer size="sm" />
            <Card variant="solid" padding="md" radius="lg">
              <View style={styles.compatRow}>
                <View style={styles.compatChart}>
                  <Text style={styles.compatChartLabel}>Profilul tău</Text>
                  <RiasecRadarChart
                    scores={userProfile.scores}
                    size={140}
                    delay={0}
                    showLabels={false}
                    dominantDimensions={userProfile.dominantDimensions}
                    overlayScores={idealProfile}
                    overlayColor={compatColor}
                  />
                  <View style={styles.legend}>
                    <View style={[styles.legendDot, { backgroundColor: Colors.primary }]} />
                    <Text style={styles.legendText}>Tu</Text>
                    <View style={[styles.legendDot, { backgroundColor: Colors.accent, marginLeft: 10 }]} />
                    <Text style={styles.legendText}>Ideal</Text>
                  </View>
                </View>
                <View style={styles.compatScore}>
                  <Text
                    style={[styles.compatPercent, { color: compatColor }]}
                  >
                    {compatibility}%
                  </Text>
                  <Text style={styles.compatLabel}>potrivire</Text>
                  <Spacer size="sm" />
                  {RIASEC_DIMENSIONS.filter(
                    (d) => (card.riasecDimensions ?? []).includes(d),
                  ).map((dim) => (
                    <View key={dim} style={styles.dimRow}>
                      <View
                        style={[
                          styles.dimDot,
                          { backgroundColor: RIASEC_COLORS[dim] },
                        ]}
                      />
                      <Text style={[styles.dimName, { color: RIASEC_COLORS[dim] }]}>
                        {RIASEC_NAMES[dim]}
                      </Text>
                      <Text style={styles.dimScore}>
                        {userProfile.scores[dim]}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            </Card>
          </>
        ) : null}

        <Spacer size="lg" />
        <Text style={styles.sectionLabel}>O zi din viața ta</Text>
        <Spacer size="sm" />
        <Card variant="solid" padding="md" radius="lg">
          <View style={{ gap: Spacing.sm }}>
            {card.dayInTheLife.map((entry, idx) => (
              <View key={idx} style={styles.timelineRow}>
                <View style={styles.timelineDot} />
                <Text style={styles.timelineText}>{entry}</Text>
              </View>
            ))}
          </View>
        </Card>

        <Spacer size="lg" />
        <Text style={styles.sectionLabel}>Skill-uri cheie</Text>
        <Spacer size="sm" />
        <Card variant="solid" padding="md" radius="lg">
          <View style={{ gap: Spacing.md }}>
            {card.skills.map((skill) => (
              <View key={skill.name}>
                <View style={styles.skillRow}>
                  <Text style={styles.skillName}>{skill.name}</Text>
                  <Text style={styles.skillLevel}>{skill.matchLevel}/10</Text>
                </View>
                <View style={styles.skillTrack}>
                  <View
                    style={[
                      styles.skillFill,
                      { width: `${skill.matchLevel * 10}%` },
                    ]}
                  />
                </View>
              </View>
            ))}
          </View>
        </Card>

        <Spacer size="lg" />
        <Text style={styles.sectionLabel}>Domenii înrudite</Text>
        <Spacer size="sm" />
        <View style={styles.fields}>
          {card.relatedFields.map((field) => (
            <View key={field} style={styles.fieldChip}>
              <Text style={styles.fieldText}>{field}</Text>
            </View>
          ))}
        </View>

        <Spacer size="xxl" />
        <Divider width={80} />
        <Spacer size="md" />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  hero: {
    height: 360,
    padding: Spacing.lg,
    paddingTop: Spacing.xxxl,
    justifyContent: 'flex-end',
    overflow: 'hidden',
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(10, 10, 15, 0.35)',
  },
  closeBtn: {
    position: 'absolute',
    top: Spacing.xxl,
    right: Spacing.lg,
  },
  heroContent: { gap: Spacing.sm },
  heroEmoji: { fontSize: 52 },
  heroTitle: {
    ...Typography.h1,
    color: Colors.textPrimary,
  },
  heroTagline: {
    ...Typography.body,
    color: Colors.textPrimary,
    opacity: 0.9,
  },
  heroBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs + 2,
  },
  riasecBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs + 2,
    marginTop: 2,
  },
  riasecBadge: {
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: Radius.pill,
    borderWidth: 1,
  },
  riasecBadgeText: {
    ...Typography.micro,
    fontWeight: '700',
  },
  scroll: {
    padding: Spacing.lg,
  },
  body: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  whyYouCard: {
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    padding: Spacing.md,
  },
  whyYouText: {
    ...Typography.body,
    color: Colors.textPrimary,
  },
  sectionLabel: {
    ...Typography.micro,
    color: Colors.primaryLight,
    textTransform: 'uppercase',
  },
  compatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  compatChart: {
    alignItems: 'center',
    gap: 6,
  },
  compatChartLabel: {
    ...Typography.micro,
    color: Colors.textMuted,
    textTransform: 'uppercase',
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  legendText: {
    ...Typography.micro,
    color: Colors.textMuted,
  },
  compatScore: {
    flex: 1,
    alignItems: 'center',
  },
  compatPercent: {
    ...Typography.display,
    fontSize: 44,
  },
  compatLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  dimRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 6,
    width: '100%',
    justifyContent: 'flex-start',
  },
  dimDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  dimName: {
    ...Typography.caption,
    flex: 1,
  },
  dimScore: {
    ...Typography.bodyEmphasis,
    color: Colors.textPrimary,
  },
  timelineRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm + 2,
  },
  timelineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primaryLight,
    marginTop: 8,
  },
  timelineText: {
    ...Typography.body,
    color: Colors.textPrimary,
    flex: 1,
  },
  skillRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  skillName: {
    ...Typography.bodyEmphasis,
    color: Colors.textPrimary,
  },
  skillLevel: {
    ...Typography.caption,
    color: Colors.primaryLight,
  },
  skillTrack: {
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.surfaceElevated,
    overflow: 'hidden',
  },
  skillFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  fields: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs + 2,
  },
  fieldChip: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    borderRadius: Radius.pill,
  },
  fieldText: {
    ...Typography.bodyEmphasis,
    color: Colors.textSecondary,
  },
});
