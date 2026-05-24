import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Badge,
  Button,
  Card,
  Container,
  FadeIn,
  ProgressBar,
  PulseGlow,
  Screen,
  SlideUp,
  Spacer,
} from '@/components';
import {
  Colors,
  RIASEC_COLORS,
  RIASEC_DIMENSIONS,
  RIASEC_NAMES,
  RIASEC_TAGLINES,
  Radius,
  Spacing,
  Typography,
} from '@/constants';
import { useAuth, useCareerSuggestions, useProfile } from '@/hooks';
import {
  useOnboardingStore,
  useRiasecStore,
  useUserStore,
} from '@/store';

const BADGES = [
  { id: 'first-step', emoji: '✦', label: 'Primii pași' },
  { id: 'compass', emoji: '🧭', label: 'Explorator' },
  { id: 'reporter', emoji: '📸', label: 'Reporter' },
  { id: 'curious', emoji: '🤔', label: 'Curios' },
] as const;

export function ProfileContent() {
  const router = useRouter();
  const { profile } = useProfile();
  const { cards } = useCareerSuggestions();
  const { signOut } = useAuth();
  const displayName = useUserStore((s) => s.displayName);
  const role = useUserStore((s) => s.role);
  const onboarding = useOnboardingStore();
  const riasecProfile = useRiasecStore((s) => s.profile);
  const startRetake = useRiasecStore((s) => s.startRetake);

  const name = profile?.name ?? displayName ?? 'Aventurier';
  const initials = useMemo(() => {
    const parts = name.split(' ').filter(Boolean);
    if (parts.length === 0) return '✦';
    if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }, [name]);

  const reactions = useMemo(() => {
    const summary = { love: 0, curious: 0, skip: 0 };
    for (const card of cards as Array<typeof cards[number] & { reaction?: string }>) {
      const r = card.reaction;
      if (r === 'love' || r === 'curious' || r === 'skip') summary[r] += 1;
    }
    return summary;
  }, [cards]);

  const xp = profile?.xp ?? 0;
  const level = profile?.level ?? 1;
  const xpProgress = Math.min(1, (xp % 100) / 100);

  const handleSignOut = async () => {
    await signOut();
    router.replace('/auth');
  };

  const handleRetakeRiasec = () => {
    startRetake();
    router.push('/(onboarding)/riasec-intro');
  };

  const sortedRiasecDimensions = useMemo(() => {
    if (!riasecProfile) return [...RIASEC_DIMENSIONS];
    return [...RIASEC_DIMENSIONS].sort(
      (a, b) => riasecProfile.scores[b] - riasecProfile.scores[a],
    );
  }, [riasecProfile]);

  const onboardingChips = [
    { label: 'Pasiuni', count: onboarding.passions.length },
    { label: 'Materii', count: onboarding.schoolSubjects.length },
    { label: 'Timp liber', count: onboarding.freeTime.length },
    { label: 'Valori', count: onboarding.values.length },
    { label: 'Stil', count: onboarding.workStyle.length },
  ];

  return (
    <Screen>
      <LinearGradient
        colors={[Colors.background, '#0E0E18', Colors.background]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.glow} pointerEvents="none">
        <PulseGlow size={300} intensity={0.16} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Container horizontal="lg">
          <Spacer size="xl" />
          <FadeIn duration={500}>
            <View style={styles.avatarWrap}>
              <LinearGradient
                colors={[Colors.primaryLight, Colors.primary, Colors.primaryDark]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={StyleSheet.absoluteFill}
              />
              <Text style={styles.avatarInitials}>{initials}</Text>
            </View>
          </FadeIn>
          <Spacer size="md" />
          <SlideUp delay={140} from={20}>
            <Text style={styles.name}>{name}</Text>
          </SlideUp>
          <SlideUp delay={220} from={16}>
            <View style={styles.metaRow}>
              <Badge label={role === 'parent' ? 'Părinte' : 'Elev'} />
              {profile?.school ? (
                <Badge label={profile.school} tone="neutral" />
              ) : null}
              {profile?.city ? (
                <Badge label={profile.city} tone="neutral" />
              ) : null}
              {profile?.grade ? (
                <Badge label={`Clasa a ${profile.grade}-a`} tone="neutral" />
              ) : null}
            </View>
          </SlideUp>

          <Spacer size="lg" />
          <SlideUp delay={320} from={24}>
            <Card variant="solid" padding="lg" radius="xl" elevated>
              <View style={styles.xpHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.sectionLabel}>Nivelul tău</Text>
                  <Text style={styles.xpTitle}>{xp} XP</Text>
                </View>
                <View style={styles.levelBadge}>
                  <Text style={styles.levelText}>{level}</Text>
                </View>
              </View>
              <Spacer size="sm" />
              <ProgressBar value={xpProgress} height={8} />
            </Card>
          </SlideUp>

          <Spacer size="lg" />
          <Text style={styles.sectionLabel}>Profilul meu RIASEC</Text>
          <Spacer size="sm" />
          <SlideUp delay={360} from={20}>
            {riasecProfile ? (
              <Card variant="solid" padding="lg" radius="xl" elevated>
                <View style={styles.riasecHeader}>
                  <View
                    style={[
                      styles.riasecCodeBadge,
                      {
                        borderColor:
                          RIASEC_COLORS[riasecProfile.dominantDimensions[0]],
                        shadowColor:
                          RIASEC_COLORS[riasecProfile.dominantDimensions[0]],
                      },
                    ]}
                  >
                    <Text
                      style={[
                        styles.riasecCodeText,
                        {
                          color:
                            RIASEC_COLORS[riasecProfile.dominantDimensions[0]],
                        },
                      ]}
                    >
                      {riasecProfile.dominantCode}
                    </Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.riasecHeaderLabel}>
                      Codul tău dominant
                    </Text>
                    <Text style={styles.riasecHeaderBody}>
                      {riasecProfile.dominantDimensions
                        .map((d) => RIASEC_NAMES[d])
                        .join(' · ')}
                    </Text>
                  </View>
                </View>
                <Spacer size="md" />
                <View style={styles.miniBars}>
                  {sortedRiasecDimensions.map((dim) => (
                    <View key={dim} style={styles.miniBarRow}>
                      <View
                        style={[
                          styles.miniLetterBadge,
                          {
                            backgroundColor: `${RIASEC_COLORS[dim]}24`,
                            borderColor: RIASEC_COLORS[dim],
                          },
                        ]}
                      >
                        <Text style={styles.miniLetterText}>{dim}</Text>
                      </View>
                      <View style={styles.miniInfo}>
                        <View style={styles.miniTopRow}>
                          <Text style={styles.miniName}>
                            {RIASEC_NAMES[dim]}
                          </Text>
                          <Text
                            style={[
                              styles.miniScore,
                              { color: RIASEC_COLORS[dim] },
                            ]}
                          >
                            {riasecProfile.scores[dim]}
                          </Text>
                        </View>
                        <Text style={styles.miniTagline}>
                          {RIASEC_TAGLINES[dim]}
                        </Text>
                        <View style={styles.miniTrack}>
                          <View
                            style={[
                              styles.miniFill,
                              {
                                width: `${riasecProfile.scores[dim]}%`,
                                backgroundColor: RIASEC_COLORS[dim],
                              },
                            ]}
                          />
                        </View>
                      </View>
                    </View>
                  ))}
                </View>
                <Spacer size="md" />
                <Button
                  label="Retestează-te"
                  variant="secondary"
                  fullWidth
                  onPress={handleRetakeRiasec}
                />
              </Card>
            ) : (
              <Card variant="outline" padding="lg" radius="lg">
                <Text style={styles.riasecEmptyTitle}>
                  Nu ai completat încă evaluarea RIASEC
                </Text>
                <Text style={styles.riasecEmptyBody}>
                  24 de întrebări validate științific care îți dezvăluie profilul
                  vocațional.
                </Text>
                <Spacer size="md" />
                <Button
                  label="Începe evaluarea"
                  fullWidth
                  onPress={handleRetakeRiasec}
                />
              </Card>
            )}
          </SlideUp>

          <Spacer size="lg" />
          <Text style={styles.sectionLabel}>Profilul tău din onboarding</Text>
          <Spacer size="sm" />
          <SlideUp delay={400} from={20}>
            <Card variant="solid" padding="md" radius="lg">
              <View style={styles.chipsRow}>
                {onboardingChips.map((chip) => (
                  <View key={chip.label} style={styles.summaryChip}>
                    <Text style={styles.summaryCount}>{chip.count}</Text>
                    <Text style={styles.summaryLabel}>{chip.label}</Text>
                  </View>
                ))}
              </View>
            </Card>
          </SlideUp>

          <Spacer size="lg" />
          <Text style={styles.sectionLabel}>Reacții la cariere</Text>
          <Spacer size="sm" />
          <SlideUp delay={480} from={20}>
            <View style={styles.reactionRow}>
              <ReactionCell emoji="🔥" count={reactions.love} label="Love" />
              <ReactionCell emoji="🤔" count={reactions.curious} label="Curios" />
              <ReactionCell emoji="❌" count={reactions.skip} label="Skip" />
            </View>
          </SlideUp>

          <Spacer size="lg" />
          <Text style={styles.sectionLabel}>Insigne</Text>
          <Spacer size="sm" />
          <SlideUp delay={560} from={20}>
            <View style={styles.badgesGrid}>
              {BADGES.map((badge, idx) => (
                <View key={badge.id} style={styles.badgeCell}>
                  <View
                    style={[
                      styles.badgeIcon,
                      idx === 0 && styles.badgeEarned,
                    ]}
                  >
                    <Text style={styles.badgeEmoji}>{badge.emoji}</Text>
                  </View>
                  <Text style={styles.badgeLabel}>{badge.label}</Text>
                </View>
              ))}
            </View>
          </SlideUp>

          <Spacer size="xl" />
          <Button label="Ieși din cont" variant="secondary" fullWidth onPress={handleSignOut} />
          <Spacer size="xxxl" />
          <Spacer size="xxxl" />
        </Container>
      </ScrollView>
    </Screen>
  );
}

interface ReactionCellProps {
  emoji: string;
  count: number;
  label: string;
}

function ReactionCell({ emoji, count, label }: ReactionCellProps) {
  return (
    <View style={styles.reactionCell}>
      <Text style={styles.reactionEmoji}>{emoji}</Text>
      <Text style={styles.reactionCount}>{count}</Text>
      <Text style={styles.reactionLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  glow: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    paddingTop: Spacing.xxxl,
  },
  scroll: { paddingBottom: Spacing.xxxl * 2 },
  avatarWrap: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.55,
    shadowRadius: 24,
    elevation: 12,
  },
  avatarInitials: {
    ...Typography.display,
    color: Colors.textPrimary,
    fontSize: 40,
  },
  name: {
    ...Typography.h1,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  metaRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs + 2,
    justifyContent: 'center',
  },
  sectionLabel: {
    ...Typography.micro,
    color: Colors.primaryLight,
    textTransform: 'uppercase',
  },
  xpHeader: { flexDirection: 'row', alignItems: 'center' },
  xpTitle: {
    ...Typography.h2,
    color: Colors.textPrimary,
  },
  levelBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOpacity: 0.6,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 0 },
    elevation: 8,
  },
  levelText: {
    ...Typography.h3,
    color: Colors.textPrimary,
  },
  chipsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    justifyContent: 'space-between',
  },
  summaryChip: {
    alignItems: 'center',
    minWidth: 64,
    paddingVertical: Spacing.xs,
  },
  summaryCount: {
    ...Typography.h2,
    color: Colors.primaryLight,
  },
  summaryLabel: {
    ...Typography.micro,
    color: Colors.textSecondary,
    textTransform: 'uppercase',
  },
  reactionRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  reactionCell: {
    flex: 1,
    paddingVertical: Spacing.md,
    backgroundColor: Colors.card,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    alignItems: 'center',
    gap: 4,
  },
  reactionEmoji: { fontSize: 28 },
  reactionCount: {
    ...Typography.h2,
    color: Colors.textPrimary,
  },
  reactionLabel: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  badgesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  badgeCell: {
    width: '22%',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  badgeIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surfaceElevated,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  badgeEarned: {
    backgroundColor: 'rgba(108, 99, 255, 0.2)',
    borderColor: Colors.primary,
  },
  badgeEmoji: { fontSize: 24 },
  badgeLabel: {
    ...Typography.micro,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  riasecHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  riasecCodeBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: Radius.lg,
    borderWidth: 1.5,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
    elevation: 4,
  },
  riasecCodeText: {
    ...Typography.h1,
    letterSpacing: 4,
  },
  riasecHeaderLabel: {
    ...Typography.micro,
    color: Colors.primaryLight,
    textTransform: 'uppercase',
  },
  riasecHeaderBody: {
    ...Typography.bodyEmphasis,
    color: Colors.textPrimary,
  },
  miniBars: { gap: Spacing.sm + 2 },
  miniBarRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: Spacing.sm,
  },
  miniLetterBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    marginTop: 2,
  },
  miniLetterText: {
    ...Typography.bodyEmphasis,
    color: Colors.textPrimary,
  },
  miniInfo: { flex: 1, gap: 4 },
  miniTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  miniName: {
    ...Typography.bodyEmphasis,
    color: Colors.textPrimary,
  },
  miniScore: {
    ...Typography.bodyEmphasis,
  },
  miniTagline: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  miniTrack: {
    height: 6,
    backgroundColor: Colors.surfaceElevated,
    borderRadius: Radius.pill,
    overflow: 'hidden',
    marginTop: 4,
  },
  miniFill: {
    height: '100%',
    borderRadius: Radius.pill,
  },
  riasecEmptyTitle: {
    ...Typography.h3,
    color: Colors.textPrimary,
  },
  riasecEmptyBody: {
    ...Typography.body,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
});
