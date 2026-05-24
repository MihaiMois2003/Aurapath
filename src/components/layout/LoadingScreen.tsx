import { StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { PulseGlow } from '@/components/animations';
import { Screen } from './Screen';
import { Colors, Spacing, Typography } from '@/constants';

interface LoadingScreenProps {
  message?: string;
}

export function LoadingScreen({ message = 'Se încarcă...' }: LoadingScreenProps) {
  return (
    <Screen withSafeArea={false}>
      <LinearGradient
        colors={[Colors.background, '#0E0E18', Colors.background]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.center} pointerEvents="none">
        <PulseGlow size={260} intensity={0.18} duration={2200} />
        <Text style={styles.spark}>✦</Text>
      </View>
      <View style={styles.bottom}>
        <Text style={styles.message}>{message}</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  center: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spark: {
    fontSize: 64,
    color: Colors.textPrimary,
    textShadowColor: Colors.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 28,
  },
  bottom: {
    position: 'absolute',
    bottom: Spacing.xxl,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  message: {
    ...Typography.caption,
    color: Colors.textSecondary,
  },
});
