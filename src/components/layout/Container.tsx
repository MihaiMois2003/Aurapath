import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { Spacing } from '@/constants';

interface ContainerProps {
  children: ReactNode;
  style?: ViewStyle;
  horizontal?: keyof typeof Spacing;
  vertical?: keyof typeof Spacing;
  center?: boolean;
}

export function Container({
  children,
  style,
  horizontal = 'lg',
  vertical,
  center = false,
}: ContainerProps) {
  return (
    <View
      style={[
        styles.container,
        {
          paddingHorizontal: Spacing[horizontal],
          paddingVertical: vertical ? Spacing[vertical] : 0,
        },
        center && styles.center,
        style,
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
});
