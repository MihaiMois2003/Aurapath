import { Pressable, StyleSheet, Text, View } from 'react-native';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import {
  Colors,
  Radius,
  Shadows,
  Spacing,
  Springs,
  Typography,
} from '@/constants';
import type { UserRole } from '@/types';

interface RoleCardProps {
  role: UserRole;
  title: string;
  description: string;
  emoji: string;
  selected: boolean;
  onPress: () => void;
}

export function RoleCard({
  title,
  description,
  emoji,
  selected,
  onPress,
}: RoleCardProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Animated.View
      style={[animatedStyle, selected && Shadows.glow, styles.wrapper]}
    >
      <Pressable
        accessibilityRole="radio"
        accessibilityState={{ selected }}
        onPressIn={() => {
          scale.value = withSpring(0.97, Springs.snappy);
        }}
        onPressOut={() => {
          scale.value = withSpring(1, Springs.bouncy);
        }}
        onPress={() => {
          void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          onPress();
        }}
        style={[
          styles.card,
          selected ? styles.cardSelected : styles.cardIdle,
        ]}
      >
        {selected ? (
          <LinearGradient
            colors={['rgba(108, 99, 255, 0.18)', 'rgba(167, 139, 250, 0.08)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
        ) : null}
        <View style={styles.row}>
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
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  card: {
    borderRadius: Radius.xl,
    padding: Spacing.lg,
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  emoji: {
    fontSize: 36,
  },
  text: {
    flex: 1,
    gap: 4,
  },
  title: {
    ...Typography.h3,
    color: Colors.textPrimary,
  },
  description: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
  indicator: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  indicatorOff: {
    borderColor: Colors.cardBorder,
  },
  indicatorOn: {
    borderColor: Colors.primary,
    backgroundColor: Colors.primary,
  },
  indicatorDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.textPrimary,
  },
});
