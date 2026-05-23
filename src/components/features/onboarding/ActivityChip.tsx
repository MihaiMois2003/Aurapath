import { Pressable, StyleSheet, Text } from 'react-native';
import * as Haptics from 'expo-haptics';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Colors, Radius, Shadows, Spacing, Springs, Typography } from '@/constants';

interface ActivityChipProps {
  label: string;
  emoji?: string;
  selected: boolean;
  onPress: () => void;
}

export function ActivityChip({ label, emoji, selected, onPress }: ActivityChipProps) {
  const scale = useSharedValue(1);
  const selection = useSharedValue(selected ? 1 : 0);

  selection.value = withTiming(selected ? 1 : 0, { duration: 220 });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    backgroundColor: selection.value > 0.5 ? Colors.primary : Colors.card,
    borderColor:
      selection.value > 0.5 ? Colors.primaryLight : Colors.cardBorder,
  }));

  const handlePress = () => {
    void Haptics.selectionAsync();
    onPress();
  };

  return (
    <Animated.View
      style={[styles.shadow, selected && Shadows.glow, animatedStyle, styles.chip]}
    >
      <Pressable
        accessibilityRole="checkbox"
        accessibilityState={{ checked: selected }}
        accessibilityLabel={label}
        onPressIn={() => {
          scale.value = withSpring(0.94, Springs.snappy);
        }}
        onPressOut={() => {
          scale.value = withSpring(1, Springs.bouncy);
        }}
        onPress={handlePress}
        style={styles.pressable}
      >
        {emoji ? <Text style={styles.emoji}>{emoji}</Text> : null}
        <Text
          style={[styles.label, selected && styles.labelSelected]}
          numberOfLines={1}
        >
          {label}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  shadow: {},
  chip: {
    borderWidth: 1,
    borderRadius: Radius.pill,
    overflow: 'hidden',
  },
  pressable: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm + 2,
    gap: Spacing.xs + 2,
  },
  emoji: {
    fontSize: 16,
  },
  label: {
    ...Typography.bodyEmphasis,
    color: Colors.textSecondary,
  },
  labelSelected: {
    color: Colors.textPrimary,
  },
});
