import { StyleSheet, View, type ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors } from '@/constants';

interface DividerProps {
  width?: number;
  thickness?: number;
  gradient?: boolean;
  style?: ViewStyle;
}

export function Divider({
  width = 64,
  thickness = 2,
  gradient = true,
  style,
}: DividerProps) {
  if (gradient) {
    return (
      <LinearGradient
        colors={['transparent', Colors.primary, 'transparent']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[
          styles.divider,
          { width, height: thickness, borderRadius: thickness / 2 },
          style,
        ]}
      />
    );
  }
  return (
    <View
      style={[
        styles.solid,
        { width, height: thickness, borderRadius: thickness / 2 },
        style,
      ]}
    />
  );
}

const styles = StyleSheet.create({
  divider: {
    alignSelf: 'center',
  },
  solid: {
    backgroundColor: Colors.cardBorder,
    alignSelf: 'center',
  },
});
