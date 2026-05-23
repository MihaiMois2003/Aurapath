import type { ReactNode } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type AccessibilityRole,
  type ViewStyle,
} from 'react-native';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import {
  Colors,
  Radius,
  Shadows,
  Spacing,
  Springs,
  Typography,
} from '@/constants';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  hapticStyle?: Haptics.ImpactFeedbackStyle;
  style?: ViewStyle;
  accessibilityRole?: AccessibilityRole;
  accessibilityLabel?: string;
}

const SIZE_STYLES: Record<ButtonSize, { paddingV: number; paddingH: number; radius: number; }> = {
  sm: { paddingV: Spacing.sm + 2, paddingH: Spacing.lg, radius: Radius.lg },
  md: { paddingV: Spacing.md - 2, paddingH: Spacing.xl, radius: Radius.xl },
  lg: { paddingV: Spacing.md + 4, paddingH: Spacing.xxl, radius: Radius.pill },
};

export function Button({
  label,
  onPress,
  variant = 'primary',
  size = 'lg',
  fullWidth = false,
  disabled = false,
  loading = false,
  leadingIcon,
  trailingIcon,
  hapticStyle = Haptics.ImpactFeedbackStyle.Medium,
  style,
  accessibilityRole = 'button',
  accessibilityLabel,
}: ButtonProps) {
  const scale = useSharedValue(1);
  const glow = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: 0.5 + glow.value * 0.5,
    transform: [{ scale: 1 + glow.value * 0.08 }],
  }));

  const sizing = SIZE_STYLES[size];
  const isDisabled = disabled || loading;

  const handlePressIn = () => {
    scale.value = withSpring(0.96, Springs.snappy);
    glow.value = withTiming(1, { duration: 160 });
  };

  const handlePressOut = () => {
    scale.value = withSpring(1, Springs.bouncy);
    glow.value = withTiming(0, { duration: 220 });
  };

  const handlePress = () => {
    if (isDisabled) return;
    void Haptics.impactAsync(hapticStyle);
    onPress();
  };

  const content = (
    <View style={styles.content}>
      {leadingIcon ? <View style={styles.iconLeading}>{leadingIcon}</View> : null}
      <Text
        style={[
          styles.label,
          variant === 'ghost' && { color: Colors.textPrimary },
          variant === 'secondary' && { color: Colors.textPrimary },
          isDisabled && styles.disabledLabel,
        ]}
        numberOfLines={1}
      >
        {loading ? '...' : label}
      </Text>
      {trailingIcon ? <View style={styles.iconTrailing}>{trailingIcon}</View> : null}
    </View>
  );

  return (
    <Animated.View
      style={[
        fullWidth ? styles.fullWidth : undefined,
        animatedStyle,
        style,
      ]}
    >
      <Pressable
        accessibilityRole={accessibilityRole}
        accessibilityLabel={accessibilityLabel ?? label}
        accessibilityState={{ disabled: isDisabled, busy: loading }}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
        disabled={isDisabled}
        style={({ pressed }) => [
          styles.pressable,
          {
            paddingVertical: sizing.paddingV,
            paddingHorizontal: sizing.paddingH,
            borderRadius: sizing.radius,
          },
          variant === 'primary' && Shadows.glow,
          variant === 'secondary' && styles.secondary,
          variant === 'ghost' && styles.ghost,
          isDisabled && styles.disabled,
          pressed && variant !== 'primary' && { opacity: 0.85 },
        ]}
      >
        {variant === 'primary' ? (
          <>
            <Animated.View style={[StyleSheet.absoluteFill, glowStyle]}>
              <LinearGradient
                colors={[Colors.primaryLight, Colors.primary, Colors.primaryDark]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={[StyleSheet.absoluteFill, { borderRadius: sizing.radius }]}
              />
            </Animated.View>
            {content}
          </>
        ) : (
          content
        )}
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  fullWidth: { width: '100%' },
  pressable: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconLeading: { marginRight: Spacing.sm },
  iconTrailing: { marginLeft: Spacing.sm },
  label: {
    ...Typography.button,
    color: Colors.textPrimary,
  },
  secondary: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  disabled: {
    opacity: 0.45,
  },
  disabledLabel: {
    color: Colors.textMuted,
  },
});
