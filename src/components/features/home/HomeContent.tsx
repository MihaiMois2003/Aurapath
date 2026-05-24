import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';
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
import { Colors, RIASEC_COLORS, RIASEC_NAMES, Radius, Spacing, Typography } from '@/constants';
import { useCareerSuggestions, useProfile } from '@/hooks';
import { useRiasecStore, useUserStore } from '@/store';
import type { CareerCard } from '@/types';
import { RiasecRadarChart } from '@/components/features/riasec';

type IoniconName = React.ComponentProps<typeof Ionicons>['name'];

interface QuickAction {
  emoji: string;
  title: string;
  description: string;
  route: string;
  icon: IoniconName;
}

const QUICK_ACTIONS: QuickAction[] = [
  {
    emoji: '🧭',
    title: 'Explorează Cariere',
    description: 'Carduri swipe-able cu cariere care ți se potrivesc.',
    route: '/(main)/compass',
    icon: 'compass',
  },
  {
    emoji: '🗺️',
    title: 'Harta Cluj',
    description: 'Școli și activități extracurriculare în direct.',
    route: '/(main)/map',
    icon: 'map',
  },
  {
    emoji: '📸',
    title: 'Raportează o Problemă',
    description: 'AI-ul analizează imaginea și asignează severitatea.',
    route: '/(main)/report',
    icon: 'camera',
  },
];

export function HomeContent() {
  const router = useRouter();
  const { profile } = useProfile();
  const { cards } = useCareerSuggestions();
  const displayName = useUserStore((s) => s.displayName);
  const role = useUserStore((s) => s.role);
  const riasecProfile = useRiasecStore((s) => s.profile);

  const name = profile?.name ?? displayName ?? 'Aventurier';
  const xp = profile?.xp ?? 0;
  const level = profile?.level ?? 1;
  const xpToNextLevel = level * 100;
  const xpProgress = Math.min(1, (xp % 100) / 100);

  const unreactedCount = cards.filter((c) => !(c as CareerCard & { reaction?: string }).reaction).length;

  return (
    <Screen>
      <LinearGradient
        colors={[Colors.background, '#0E0E18', Colors.background]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.glow} pointerEvents="none">
        <PulseGlow size={320} intensity={0.16} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Container horizontal="lg">
          <Spacer size="xl" />
          <FadeIn duration={500}>
            <View style={styles.headerRow}>
              <Badge label={role === 'parent' ? 'Cont părinte' : 'Cont elev'} />
              <Badge label={`Lv ${level}`} tone="neutral" />
            </View>
          </FadeIn>
          <Spacer size="md" />
          <SlideUp delay={120} from={20}>
            <Text style={styles.greeting}>Bună, {name}! 👋</Text>
          </SlideUp>
          <Spacer size="sm" />
          <FadeIn delay={260} translateY={10}>
            <Text style={styles.subtitle}>
              Bine ai revenit. Hai să continuăm descoperirea.
            </Text>
          </FadeIn>

          <Spacer size="lg" />

          <SlideUp delay={340} from={24}>
            <Card variant="solid" padding="lg" radius="xl" elevated>
              <View style={styles.xpHeader}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.xpLabel}>Experiență</Text>
                  <Text style={styles.xpValue}>
                    {xp} / {xpToNextLevel} XP
                  </Text>
                </View>
                <View style={styles.levelBadge}>
                  <Text style={styles.levelText}>{level}</Text>
                </View>
              </View>
              <Spacer size="sm" />
              <ProgressBar value={xpProgress} height={8} />
              <Spacer size="sm" />
              <Text style={styles.xpHint}>
                {xpToNextLevel - (xp % 100)} XP până la nivelul {level + 1}
              </Text>
            </Card>
          </SlideUp>

          {riasecProfile ? (
            <>
              <Spacer size="md" />
              <SlideUp delay={440} from={20}>
                <Pressable
                  onPress={() => router.push('/(onboarding)/riasec-results')}
                  style={({ pressed }) => ({ opacity: pressed ? 0.88 : 1 })}
                >
                  <Card variant="solid" padding="md" radius="xl" elevated>
                    <View style={styles.riasecCardRow}>
                      <View style={styles.riasecCardLeft}>
                        <Text style={styles.riasecCardKicker}>Profilul tău</Text>
                        <View style={styles.riasecCodeRow}>
                          {riasecProfile.dominantDimensions.map((dim) => (
                            <View
                              key={dim}
                              style={[
                                styles.riasecCodeBadge,
                                {
                                  backgroundColor: `${RIASEC_COLORS[dim]}22`,
                                  borderColor: RIASEC_COLORS[dim],
                                },
                              ]}
                            >
                              <Text
                                style={[
                                  styles.riasecCodeLetter,
                                  { color: RIASEC_COLORS[dim] },
                                ]}
                              >
                                {dim}
                              </Text>
                            </View>
                          ))}
                        </View>
                        <Text style={styles.riasecCodeNames} numberOfLines={1}>
                          {riasecProfile.dominantDimensions
                            .map((d) => RIASEC_NAMES[d])
                            .join(' · ')}
                        </Text>
                      </View>
                      <RiasecRadarChart
                        scores={riasecProfile.scores}
                        size={120}
                        delay={600}
                        showLabels={false}
                        dominantDimensions={riasecProfile.dominantDimensions}
                      />
                    </View>
                  </Card>
                </Pressable>
              </SlideUp>
            </>
          ) : null}

          {unreactedCount > 0 ? (
            <>
              <Spacer size="md" />
              <SlideUp delay={460} from={20}>
                <Card variant="glass" padding="md" radius="lg">
                  <View style={styles.notifRow}>
                    <Text style={styles.notifEmoji}>✦</Text>
                    <View style={{ flex: 1 }}>
                      <Text style={styles.notifTitle}>
                        Ai {unreactedCount} sugestii noi de carieră
                      </Text>
                      <Text style={styles.notifBody}>
                        Apasă pentru a le explora.
                      </Text>
                    </View>
                    <Ionicons
                      name="chevron-forward"
                      size={20}
                      color={Colors.textSecondary}
                    />
                  </View>
                </Card>
              </SlideUp>
            </>
          ) : null}

          <Spacer size="xl" />
          <Text style={styles.sectionLabel}>Acțiuni rapide</Text>
          <Spacer size="md" />
          <View style={styles.actions}>
            {QUICK_ACTIONS.map((action, idx) => (
              <SlideUp key={action.title} delay={580 + idx * 100} from={24}>
                <Card variant="solid" padding="md" radius="lg">
                  <View style={styles.actionRow}>
                    <View style={styles.actionEmojiWrap}>
                      <Text style={styles.actionEmoji}>{action.emoji}</Text>
                    </View>
                    <View style={{ flex: 1, gap: 2 }}>
                      <Text style={styles.actionTitle}>{action.title}</Text>
                      <Text style={styles.actionDescription}>
                        {action.description}
                      </Text>
                    </View>
                    <Button
                      label="Deschide"
                      size="sm"
                      onPress={() => router.push(action.route as never)}
                    />
                  </View>
                </Card>
              </SlideUp>
            ))}
          </View>

          {cards.length > 0 ? (
            <>
              <Spacer size="xl" />
              <Text style={styles.sectionLabel}>Carierele tale recente</Text>
              <Spacer size="sm" />
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.careerScroll}
              >
                {cards.slice(0, 5).map((card, idx) => (
                  <SlideUp
                    key={card.id}
                    delay={760 + idx * 80}
                    from={20}
                    style={styles.careerWrap}
                  >
                    <View style={styles.careerCard}>
                      <LinearGradient
                        colors={card.gradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={StyleSheet.absoluteFill}
                      />
                      <View style={styles.careerInner}>
                        <Text style={styles.careerEmoji}>{card.emoji}</Text>
                        <Text style={styles.careerTitle}>{card.title}</Text>
                        <Text style={styles.careerTagline} numberOfLines={2}>
                          {card.tagline}
                        </Text>
                        <View style={styles.careerFooter}>
                          <Text style={styles.matchScore}>
                            {card.matchScore}% match
                          </Text>
                        </View>
                      </View>
                    </View>
                  </SlideUp>
                ))}
              </ScrollView>
            </>
          ) : null}

          <Spacer size="xxxl" />
          <Spacer size="xxxl" />
        </Container>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  glow: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    paddingTop: Spacing.xxxl,
  },
  scroll: { paddingBottom: Spacing.xxxl * 2 },
  headerRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  greeting: {
    ...Typography.h1,
    color: Colors.textPrimary,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  xpHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  xpLabel: {
    ...Typography.micro,
    color: Colors.primaryLight,
    textTransform: 'uppercase',
  },
  xpValue: {
    ...Typography.h3,
    color: Colors.textPrimary,
  },
  levelBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 14,
    elevation: 8,
  },
  levelText: {
    ...Typography.bodyEmphasis,
    color: Colors.textPrimary,
  },
  xpHint: {
    ...Typography.caption,
    color: Colors.textMuted,
  },
  notifRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  notifEmoji: {
    fontSize: 28,
    color: Colors.primaryLight,
    textShadowColor: Colors.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 14,
  },
  notifTitle: {
    ...Typography.bodyEmphasis,
    color: Colors.textPrimary,
  },
  notifBody: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  sectionLabel: {
    ...Typography.micro,
    color: Colors.primaryLight,
    textTransform: 'uppercase',
  },
  actions: { gap: Spacing.sm + 4 },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  actionEmojiWrap: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionEmoji: { fontSize: 24 },
  actionTitle: {
    ...Typography.bodyEmphasis,
    color: Colors.textPrimary,
  },
  actionDescription: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  riasecCardRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  riasecCardLeft: {
    flex: 1,
    gap: Spacing.xs,
  },
  riasecCardKicker: {
    ...Typography.micro,
    color: Colors.primaryLight,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  riasecCodeRow: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 4,
  },
  riasecCodeBadge: {
    width: 36,
    height: 36,
    borderRadius: 10,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  riasecCodeLetter: {
    ...Typography.h3,
    fontWeight: '800',
  },
  riasecCodeNames: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  careerScroll: {
    paddingHorizontal: 2,
    gap: Spacing.md,
  },
  careerWrap: {
    width: 200,
  },
  careerCard: {
    width: 200,
    height: 240,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    backgroundColor: Colors.card,
  },
  careerInner: {
    flex: 1,
    padding: Spacing.md,
    justifyContent: 'space-between',
    backgroundColor: 'rgba(10, 10, 15, 0.25)',
  },
  careerEmoji: { fontSize: 40 },
  careerTitle: {
    ...Typography.h3,
    color: Colors.textPrimary,
  },
  careerTagline: {
    ...Typography.caption,
    color: Colors.textPrimary,
    opacity: 0.85,
  },
  careerFooter: {
    flexDirection: 'row',
  },
  matchScore: {
    ...Typography.micro,
    color: Colors.textPrimary,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
});
