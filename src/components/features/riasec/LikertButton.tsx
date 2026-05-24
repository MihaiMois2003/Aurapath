import { Pressable, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Colors, Radius, Shadows, Spacing, Springs, Typography } from '@/constants';

interface LikertButtonProps {
  score: number;
  label: string;
  hint: string;
  accentColor: string;
  selected: boolean;
  onPress: () => void;
}

export function LikertButton({
  score,
  label,
  hint,
  accentColor,
  selected,
  onPress,
}: LikertButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  // Subtle tint per score: 1=red, 5=green, 3=neutral
  const tintFor = (s: number) => {
    if (s === 1) return 'rgba(239, 68, 68, 0.10)';
    if (s === 2) return 'rgba(239, 68, 68, 0.05)';
    if (s === 3) return Colors.card;
    if (s === 4) return 'rgba(74, 222, 128, 0.05)';
    return 'rgba(74, 222, 128, 0.10)';
  };

  return (
    <Animated.View style={[animatedStyle, selected && Shadows.glow]}>
      <Pressable
        accessibilityRole="radio"
        accessibilityState={{ selected }}
        accessibilityLabel={`${score}: ${label}. ${hint}`}
        onPressIn={() => {
          scale.value = withSpring(0.97, Springs.snappy);
        }}
        onPressOut={() => {
          scale.value = withSpring(1, Springs.bouncy);
        }}
        onPress={onPress}
        style={[
          styles.button,
          selected
            ? styles.selected
            : { backgroundColor: tintFor(score) },
        ]}
      >
        {selected ? (
          <LinearGradient
            colors={[`${accentColor}33`, `${accentColor}14`]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
        ) : null}
        <View
          style={[
            styles.scoreBubble,
            {
              backgroundColor: selected ? accentColor : Colors.surfaceElevated,
              borderColor: selected ? accentColor : Colors.cardBorder,
            },
          ]}
        >
          <Text
            style={[
              styles.scoreText,
              { color: selected ? Colors.textPrimary : Colors.textSecondary },
            ]}
          >
            {score}
          </Text>
        </View>
        <View style={styles.textCol}>
          <Text style={styles.label}>{label}</Text>
          <Text style={styles.hint}>{hint}</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    overflow: 'hidden',
  },
  selected: {
    borderColor: 'rgba(255,255,255,0.15)',
  },
  scoreBubble: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scoreText: {
    ...Typography.h3,
  },
  textCol: {
    flex: 1,
    gap: 2,
  },
  label: {
    ...Typography.bodyEmphasis,
    color: Colors.textPrimary,
  },
  hint: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
});
