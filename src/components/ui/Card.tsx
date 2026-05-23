import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { BlurView } from 'expo-blur';
import { Colors, Radius, Shadows, Spacing } from '@/constants';

type CardVariant = 'solid' | 'glass' | 'outline';

interface CardProps {
  children: ReactNode;
  variant?: CardVariant;
  padding?: keyof typeof Spacing;
  radius?: keyof typeof Radius;
  style?: ViewStyle;
  elevated?: boolean;
}

export function Card({
  children,
  variant = 'solid',
  padding = 'lg',
  radius = 'lg',
  style,
  elevated = false,
}: CardProps) {
  const baseStyle: ViewStyle = {
    padding: Spacing[padding],
    borderRadius: Radius[radius],
  };

  if (variant === 'glass') {
    return (
      <View
        style={[
          styles.glassContainer,
          baseStyle,
          elevated && Shadows.card,
          style,
        ]}
      >
        <BlurView
          intensity={28}
          tint="dark"
          style={[StyleSheet.absoluteFill, { borderRadius: Radius[radius] }]}
        />
        <View style={styles.glassInner}>{children}</View>
      </View>
    );
  }

  return (
    <View
      style={[
        variant === 'outline' ? styles.outline : styles.solid,
        baseStyle,
        elevated && Shadows.card,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  solid: {
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.glassBorder,
  },
  glassContainer: {
    backgroundColor: Colors.glassFill,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    overflow: 'hidden',
  },
  glassInner: {
    position: 'relative',
    zIndex: 1,
  },
});
