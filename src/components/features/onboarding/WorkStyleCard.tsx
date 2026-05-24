import { Pressable, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Colors, Radius, Shadows, Spacing, Springs, Typography } from '@/constants';

interface WorkStyleCardProps {
  emoji: string;
  title: string;
  description: string;
  selected: boolean;
  onPress: () => void;
}

export function WorkStyleCard({
  emoji,
  title,
  description,
  selected,
  onPress,
}: WorkStyleCardProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View style={[animatedStyle, selected && Shadows.glow, styles.wrapper]}>
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: selected }}
        onPressIn={() => {
          scale.value = withSpring(0.97, Springs.snappy);
        }}
        onPressOut={() => {
          scale.value = withSpring(1, Springs.bouncy);
        }}
        onPress={() => {
          void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
          onPress();
        }}
        style={[styles.card, selected ? styles.cardSelected : styles.cardIdle]}
      >
        {selected ? (
          <LinearGradient
            colors={['rgba(108, 99, 255, 0.22)', 'rgba(167, 139, 250, 0.08)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
        ) : null}
        <Text style={styles.emoji}>{emoji}</Text>
        <View style={styles.text}>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>{description}</Text>
        </View>
        <View
          style={[
            styles.indicator,
            selected ? styles.indicatorOn : styles.indicatorOff,
          ]}
        >
          {selected ? <View style={styles.indicatorDot} /> : null}
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: { width: '100%' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: 1,
    overflow: 'hidden',
  },
  cardIdle: {
    backgroundColor: Colors.card,
    borderColor: Colors.cardBorder,
  },
  cardSelected: {
    backgroundColor: Colors.card,
    borderColor: Colors.primary,
  },
  emoji: { fontSize: 28 },
  text: { flex: 1, gap: 2 },
  title: {
    ...Typography.h3,
    color: Colors.textPrimary,
  },
  description: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  indicator: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indicatorOff: { borderColor: Colors.cardBorder },
  indicatorOn: { borderColor: Colors.primary, backgroundColor: Colors.primary },
  indicatorDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: Colors.textPrimary,
  },
});
