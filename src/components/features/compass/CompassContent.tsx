import { useMemo, useState } from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';
import {
  Button,
  Container,
  FadeIn,
  PulseGlow,
  Screen,
  Spacer,
} from '@/components';
import { Colors, Radius, Shadows, Spacing, Typography } from '@/constants';
import { useCareerSuggestions } from '@/hooks';
import type { CareerCard, CareerReaction } from '@/types';
import { CareerDetail } from './CareerDetail';
import { CareerSwipeCard } from './CareerSwipeCard';

export function CompassContent() {
  const { cards, loading, react, generateSuggestions } = useCareerSuggestions();
  const [index, setIndex] = useState(0);
  const [detailCard, setDetailCard] = useState<CareerCard | null>(null);
  const [generating, setGenerating] = useState(false);

  const queue = useMemo(
    () =>
      cards.filter(
        (c) => !(c as CareerCard & { reaction?: string }).reaction,
      ),
    [cards],
  );

  const top = queue[index];
  const next = queue[index + 1];
  const after = queue[index + 2];

  const handleSwipe = async (reaction: CareerReaction) => {
    if (!top) return;
    void Haptics.impactAsync(
      reaction === 'love'
        ? Haptics.ImpactFeedbackStyle.Heavy
        : reaction === 'curious'
        ? Haptics.ImpactFeedbackStyle.Medium
        : Haptics.ImpactFeedbackStyle.Light,
    );
    await react(top.id, reaction);
    setIndex((i) => i + 1);
  };

  const handleSurpriseMe = async () => {
    setGenerating(true);
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    await generateSuggestions();
    setIndex(0);
    setGenerating(false);
  };

  const handleButton = (reaction: CareerReaction) => () => {
    void handleSwipe(reaction);
  };

  return (
    <Screen>
      <LinearGradient
        colors={[Colors.background, '#0E0E18', Colors.background]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.glow} pointerEvents="none">
        <PulseGlow size={320} intensity={0.18} />
      </View>

      <Container horizontal="lg" style={styles.body}>
        <FadeIn duration={500}>
          <View style={styles.header}>
            <Text style={styles.kicker}>Career Compass</Text>
            <Text style={styles.title}>Glisează pentru a descoperi</Text>
            <Text style={styles.subtitle}>
              Dreapta = îmi place • Sus = curios • Stânga = treci
            </Text>
          </View>
        </FadeIn>

        <View style={styles.deckWrap}>
          {loading && queue.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>✦</Text>
              <Text style={styles.emptyTitle}>Pregătim cariere pentru tine...</Text>
            </View>
          ) : queue.length === 0 || !top ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyEmoji}>🎯</Text>
              <Text style={styles.emptyTitle}>Ai parcurs toate cardurile.</Text>
              <Text style={styles.emptyBody}>
                Cere AI-ului să găsească alte direcții pentru tine.
              </Text>
              <Spacer size="lg" />
              <Button
                label={generating ? 'Generăm...' : 'Surprinde-mă'}
                loading={generating}
                disabled={generating}
                onPress={handleSurpriseMe}
                trailingIcon={
                  <Ionicons name="sparkles" size={18} color={Colors.textPrimary} />
                }
              />
            </View>
          ) : (
            <View style={styles.deck}>
              {after ? (
                <CareerSwipeCard
                  key={`${after.id}-2`}
                  card={after}
                  layered={2}
                  isTop={false}
                  onSwipe={() => undefined}
                  onTap={() => undefined}
                />
              ) : null}
              {next ? (
                <CareerSwipeCard
                  key={`${next.id}-1`}
                  card={next}
                  layered={1}
                  isTop={false}
                  onSwipe={() => undefined}
                  onTap={() => undefined}
                />
              ) : null}
              <CareerSwipeCard
                key={`${top.id}-0`}
                card={top}
                layered={0}
                isTop
                onSwipe={handleSwipe}
                onTap={() => setDetailCard(top)}
              />
            </View>
          )}
        </View>

        {top ? (
          <View style={styles.controls}>
            <ActionButton
              icon="close"
              color={Colors.danger}
              onPress={handleButton('skip')}
              accessibilityLabel="Treci mai departe"
            />
            <ActionButton
              icon="help"
              color={Colors.primary}
              size={64}
              onPress={handleButton('curious')}
              accessibilityLabel="Curios"
            />
            <ActionButton
              icon="heart"
              color={Colors.accent}
              onPress={handleButton('love')}
              accessibilityLabel="Îmi place"
            />
          </View>
        ) : null}

        <Spacer size="md" />
        <Spacer size="xxxl" />
      </Container>

      <Modal
        visible={!!detailCard}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setDetailCard(null)}
      >
        {detailCard ? (
          <CareerDetail card={detailCard} onClose={() => setDetailCard(null)} />
        ) : null}
      </Modal>
    </Screen>
  );
}

interface ActionButtonProps {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  color: string;
  size?: number;
  onPress: () => void;
  accessibilityLabel: string;
}

function ActionButton({
  icon,
  color,
  size = 52,
  onPress,
  accessibilityLabel,
}: ActionButtonProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      style={[
        styles.actionButton,
        Shadows.card,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <Ionicons name={icon} size={size * 0.5} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  glow: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    paddingTop: Spacing.xxxl,
  },
  body: { flex: 1, paddingTop: Spacing.xl },
  header: { gap: 4 },
  kicker: {
    ...Typography.micro,
    color: Colors.primaryLight,
    textTransform: 'uppercase',
  },
  title: {
    ...Typography.h2,
    color: Colors.textPrimary,
  },
  subtitle: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  deckWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.lg,
  },
  deck: {
    width: '100%',
    aspectRatio: 0.72,
    maxHeight: 540,
  },
  controls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  actionButton: {
    backgroundColor: Colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
    gap: Spacing.sm,
  },
  emptyEmoji: {
    fontSize: 64,
  },
  emptyTitle: {
    ...Typography.h2,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  emptyBody: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
});
