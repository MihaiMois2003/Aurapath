import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors } from '@/constants';

interface ScreenProps {
  children: ReactNode;
  style?: ViewStyle;
  withSafeArea?: boolean;
  background?: string;
}

export function Screen({
  children,
  style,
  withSafeArea = true,
  background = Colors.background,
}: ScreenProps) {
  const Wrapper = withSafeArea ? SafeAreaView : View;
  return (
    <Wrapper style={[styles.screen, { backgroundColor: background }, style]}>
      {children}
    </Wrapper>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
});
