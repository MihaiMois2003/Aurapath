import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';
import {
  Badge,
  Button,
  Card,
  Container,
  FadeIn,
  PulseGlow,
  Screen,
  SlideUp,
  Spacer,
} from '@/components';
import { Colors, Radius, Spacing, Typography } from '@/constants';
import { useOnboardingStore, useUserStore } from '@/store';

type PillarKey = 'compass' | 'map' | 'report' | 'profile';

const PILLARS: Array<{
  key: PillarKey;
  emoji: string;
  title: string;
  description: string;
  route: string;
}> = [
  {
    key: 'compass',
    emoji: '🧭',
    title: 'Career Compass',
    description: 'Descoperă cariere care ți se potrivesc cu adevărat.',
    route: '/(main)/compass',
  },
  {
    key: 'map',
    emoji: '🗺️',
    title: 'Hartă Cluj',
    description: 'Școli și activități extracurriculare, vizualizate în direct.',
    route: '/(main)/map',
  },
  {
    key: 'report',
    emoji: '📸',
    title: 'Photo Reporter',
    description: 'Semnalizează probleme din școala ta. AI-ul face restul.',
    route: '/(main)/report',
  },
  {
    key: 'profile',
    emoji: '🎓',
    title: 'Portofoliu',
    description: 'Profilul tău educațional care crește cu tine.',
    route: '/(main)/profile',
  },
];

export function HomeContent() {
  const router = useRouter();
  const role = useUserStore((s) => s.role);
  const passions = useOnboardingStore((s) => s.passions);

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
            <Badge label={role === 'parent' ? 'Cont părinte' : 'Cont elev'} />
          </FadeIn>
          <Spacer size="md" />
          <SlideUp delay={120} from={20}>
            <Text style={styles.title}>Bună,{'\n'}aventurier ✦</Text>
          </SlideUp>
          <Spacer size="sm" />
          <FadeIn delay={260} translateY={10}>
            <Text style={styles.subtitle}>
              Profilul tău e gata. Hai să-ți arătăm ce am descoperit.
            </Text>
          </FadeIn>

          <Spacer size="xl" />

          <SlideUp delay={380} from={28}>
            <Card variant="solid" padding="lg" radius="xl" elevated>
              <View style={styles.heroRow}>
                <Text style={styles.heroEmoji}>✦</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.heroTitle}>Career Compass</Text>
                  <Text style={styles.heroDescription}>
                    {passions.length > 0
                      ? `Am pregătit cariere pe baza a ${passions.length} pasiuni alese.`
                      : 'Algoritmul tău personal de descoperire e gata.'}
                  </Text>
                </View>
              </View>
              <Spacer size="md" />
              <Button
                label="Deschide Compass"
                fullWidth
                onPress={() => router.push('/(main)/compass')}
                trailingIcon={
                  <Ionicons name="arrow-forward" size={18} color={Colors.textPrimary} />
                }
              />
            </Card>
          </SlideUp>

          <Spacer size="xl" />

          <SlideUp delay={500} from={24}>
            <Card variant="solid" padding="lg" radius="xl" elevated>
              <View style={styles.heroRow}>
                <View style={styles.interviewEmoji}>
                  <Text style={{ fontSize: 26 }}>🎤</Text>
                </View>
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={styles.heroTitle}>Spark Interview</Text>
                  <Text style={styles.heroDescription}>
                    Antrenează-te pentru interviul de vis. AI-ul te ghidează în română.
                  </Text>
                </View>
              </View>
              <Spacer size="md" />
              <Button
                label="Încearcă acum"
                fullWidth
                onPress={() => router.push('/interview')}
                trailingIcon={
                  <Ionicons name="mic" size={18} color={Colors.textPrimary} />
                }
              />
            </Card>
          </SlideUp>

          <Spacer size="xl" />

          <Text style={styles.sectionLabel}>Pilonii Sparked</Text>
          <Spacer size="md" />

          <View style={styles.pillars}>
            {PILLARS.map((pillar, idx) => (
              <SlideUp key={pillar.key} delay={520 + idx * 120} from={24}>
                <Card variant="solid" padding="md" radius="lg">
                  <Pillar
                    emoji={pillar.emoji}
                    title={pillar.title}
                    description={pillar.description}
                    onPress={() => router.push(pillar.route as never)}
                  />
                </Card>
              </SlideUp>
            ))}
          </View>

          <Spacer size="xxl" />
          <Spacer size="xxxl" />
        </Container>
      </ScrollView>
    </Screen>
  );
}

interface PillarProps {
  emoji: string;
  title: string;
  description: string;
  onPress: () => void;
}

function Pillar({ emoji, title, description, onPress }: PillarProps) {
  return (
    <View style={styles.pillarRow}>
      <View style={styles.pillarEmojiWrap}>
        <Text style={styles.pillarEmoji}>{emoji}</Text>
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={styles.pillarTitle}>{title}</Text>
        <Text style={styles.pillarDescription}>{description}</Text>
      </View>
      <Ionicons
        name="chevron-forward"
        size={20}
        color={Colors.textMuted}
        onPress={onPress}
      />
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
  title: {
    ...Typography.h1,
    color: Colors.textPrimary,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  heroEmoji: {
    fontSize: 36,
    color: Colors.primaryLight,
    textShadowColor: Colors.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 18,
  },
  heroTitle: {
    ...Typography.h3,
    color: Colors.textPrimary,
  },
  heroDescription: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  sectionLabel: {
    ...Typography.micro,
    color: Colors.primaryLight,
    textTransform: 'uppercase',
  },
  interviewEmoji: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceElevated,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  pillars: { gap: Spacing.sm + 4 },
  pillarRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  pillarEmojiWrap: {
    width: 48,
    height: 48,
    borderRadius: Radius.md,
    backgroundColor: Colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pillarEmoji: { fontSize: 24 },
  pillarTitle: {
    ...Typography.bodyEmphasis,
    color: Colors.textPrimary,
  },
  pillarDescription: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
});
