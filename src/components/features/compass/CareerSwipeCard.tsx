import { useEffect } from 'react';
import { Dimensions, Pressable, StyleSheet, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';
import { Colors, RIASEC_COLORS, Radius, Spacing, Springs, Typography } from '@/constants';
import type { CareerCard, CareerReaction } from '@/types';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const SWIPE_THRESHOLD = SCREEN_WIDTH * 0.28;

const RING_SIZE = 148;
const RING_RADIUS = 62;
const RING_STROKE = 5;
const CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

interface CareerSwipeCardProps {
  card: CareerCard;
  onSwipe: (reaction: CareerReaction) => void;
  onTap: () => void;
  layered: number;
  isTop: boolean;
}

function getMatchColor(score: number): string {
  if (score >= 85) return '#4ADE80';
  if (score >= 70) return '#FFB74D';
  return '#64B5F6';
}

export function CareerSwipeCard({
  card,
  onSwipe,
  onTap,
  layered,
  isTop,
}: CareerSwipeCardProps) {
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const rotation = useSharedValue(0);
  const ringProgress = useSharedValue(0);

  useEffect(() => {
    ringProgress.value = withDelay(300, withSpring(card.matchScore / 100, Springs.smooth));
  }, [card.matchScore, ringProgress]);

  const matchColor = getMatchColor(card.matchScore);

  const ringProps = useAnimatedProps(() => {
    'worklet';
    const offset = CIRCUMFERENCE * (1 - ringProgress.value);
    return { strokeDashoffset: offset };
  });

  const trigger = (reaction: CareerReaction) => {
    onSwipe(reaction);
  };

  const pan = Gesture.Pan()
    .enabled(isTop)
    .onUpdate((event) => {
      translateX.value = event.translationX;
      translateY.value = event.translationY * 0.35;
      rotation.value = event.translationX / 18;
    })
    .onEnd((event) => {
      if (event.translationX > SWIPE_THRESHOLD) {
        translateX.value = withTiming(SCREEN_WIDTH * 1.4, { duration: 240 });
        rotation.value = withTiming(28, { duration: 240 });
        runOnJS(trigger)('love');
      } else if (event.translationX < -SWIPE_THRESHOLD) {
        translateX.value = withTiming(-SCREEN_WIDTH * 1.4, { duration: 240 });
        rotation.value = withTiming(-28, { duration: 240 });
        runOnJS(trigger)('skip');
      } else if (event.translationY < -SWIPE_THRESHOLD * 0.9) {
        translateY.value = withTiming(-SCREEN_WIDTH, { duration: 240 });
        runOnJS(trigger)('curious');
      } else {
        translateX.value = withSpring(0, Springs.bouncy);
        translateY.value = withSpring(0, Springs.bouncy);
        rotation.value = withSpring(0, Springs.bouncy);
      }
    });

  const cardStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { rotate: `${rotation.value}deg` },
      { scale: 1 - layered * 0.05 },
    ],
    opacity: 1 - layered * 0.15,
  }));

  const loveOverlay = useAnimatedStyle(() => ({
    opacity: interpolate(
      translateX.value,
      [0, SWIPE_THRESHOLD],
      [0, 1],
      Extrapolation.CLAMP,
    ),
  }));

  const skipOverlay = useAnimatedStyle(() => ({
    opacity: interpolate(
      translateX.value,
      [-SWIPE_THRESHOLD, 0],
      [1, 0],
      Extrapolation.CLAMP,
    ),
  }));

  const curiousOverlay = useAnimatedStyle(() => ({
    opacity: interpolate(
      translateY.value,
      [-SWIPE_THRESHOLD * 0.9, 0],
      [1, 0],
      Extrapolation.CLAMP,
    ),
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View
        style={[
          styles.card,
          { top: layered * 8 },
          cardStyle,
        ]}
      >
        <LinearGradient
          colors={card.gradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.darken} pointerEvents="none" />

        <Pressable
          style={styles.content}
          onPress={onTap}
          disabled={!isTop}
        >
          <View style={styles.topRow}>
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
                  <Text style={[styles.riasecBadgeText, { color: RIASEC_COLORS[dim] }]}>
                    {dim}
                  </Text>
                </View>
              ))}
            </View>
            <View style={styles.matchBadge}>
              <Text style={styles.matchText}>{card.matchScore}%</Text>
            </View>
          </View>

          <View style={styles.emojiWrap}>
            <Svg
              width={RING_SIZE}
              height={RING_SIZE}
              style={StyleSheet.absoluteFill}
            >
              <Circle
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={RING_RADIUS}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth={RING_STROKE}
                fill="none"
              />
              <AnimatedCircle
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={RING_RADIUS}
                stroke={matchColor}
                strokeWidth={RING_STROKE}
                fill="none"
                strokeDasharray={CIRCUMFERENCE}
                animatedProps={ringProps}
                strokeLinecap="round"
                rotation={-90}
                origin={`${RING_SIZE / 2}, ${RING_SIZE / 2}`}
              />
            </Svg>
            <Text style={styles.emoji}>{card.emoji}</Text>
          </View>

          <View style={styles.bottom}>
            <Text style={styles.title}>{card.title}</Text>
            <Text style={styles.tagline}>{card.tagline}</Text>
            {card.whyYou ? (
              <View style={styles.whyYouRow}>
                <Text style={styles.whyYouLabel}>De ce tu? </Text>
                <Text style={styles.whyYouText}>{card.whyYou}</Text>
              </View>
            ) : null}
            <View style={styles.fields}>
              {card.relatedFields.slice(0, 3).map((field) => (
                <View key={field} style={styles.fieldChip}>
                  <Text style={styles.fieldText}>{field}</Text>
                </View>
              ))}
            </View>
          </View>
        </Pressable>

        <Animated.View style={[styles.overlay, styles.overlayLove, loveOverlay]}>
          <Text style={styles.overlayText}>🔥 LOVE</Text>
        </Animated.View>
        <Animated.View style={[styles.overlay, styles.overlaySkip, skipOverlay]}>
          <Text style={styles.overlayText}>❌ SKIP</Text>
        </Animated.View>
        <Animated.View style={[styles.overlay, styles.overlayCurious, curiousOverlay]}>
          <Text style={styles.overlayText}>🤔 CURIOUS</Text>
        </Animated.View>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
    elevation: 18,
  },
  darken: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(10, 10, 15, 0.18)',
  },
  content: {
    flex: 1,
    padding: Spacing.lg,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  riasecBadges: {
    flexDirection: 'row',
    gap: 6,
  },
  riasecBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.pill,
    borderWidth: 1,
  },
  riasecBadgeText: {
    ...Typography.micro,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  matchBadge: {
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 2,
    borderRadius: Radius.pill,
  },
  matchText: {
    ...Typography.bodyEmphasis,
    color: Colors.textPrimary,
  },
  emojiWrap: {
    width: RING_SIZE,
    height: RING_SIZE,
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emoji: {
    fontSize: 80,
    textShadowColor: 'rgba(0, 0, 0, 0.4)',
    textShadowOffset: { width: 0, height: 4 },
    textShadowRadius: 12,
  },
  bottom: { gap: Spacing.sm },
  title: {
    ...Typography.h1,
    color: Colors.textPrimary,
  },
  tagline: {
    ...Typography.body,
    color: Colors.textPrimary,
    opacity: 0.9,
  },
  whyYouRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'baseline',
  },
  whyYouLabel: {
    ...Typography.caption,
    color: Colors.textPrimary,
    opacity: 0.6,
    fontStyle: 'italic',
  },
  whyYouText: {
    ...Typography.caption,
    color: Colors.textPrimary,
    opacity: 0.85,
    flex: 1,
  },
  fields: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs + 2,
  },
  fieldChip: {
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    paddingHorizontal: Spacing.sm + 2,
    paddingVertical: 4,
    borderRadius: Radius.pill,
  },
  fieldText: {
    ...Typography.micro,
    color: Colors.textPrimary,
  },
  overlay: {
    position: 'absolute',
    top: Spacing.xxl,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: Radius.pill,
    borderWidth: 3,
  },
  overlayText: {
    ...Typography.h3,
    color: Colors.textPrimary,
  },
  overlayLove: {
    right: Spacing.xl,
    borderColor: Colors.accent,
    backgroundColor: 'rgba(255, 101, 132, 0.18)',
    transform: [{ rotate: '-12deg' }],
  },
  overlaySkip: {
    left: Spacing.xl,
    borderColor: Colors.danger,
    backgroundColor: 'rgba(239, 68, 68, 0.18)',
    transform: [{ rotate: '12deg' }],
  },
  overlayCurious: {
    alignSelf: 'center',
    left: 0,
    right: 0,
    top: Spacing.lg,
    alignItems: 'center',
    borderColor: Colors.primaryLight,
    backgroundColor: 'rgba(108, 99, 255, 0.18)',
  },
});
