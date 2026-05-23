import { useEffect } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, Easings, Springs } from '@/constants';

interface RecordButtonProps {
  isRecording: boolean;
  onPress: () => void;
  disabled?: boolean;
}

const BUTTON_SIZE = 88;
const RING_SIZE = 128;

export function RecordButton({ isRecording, onPress, disabled = false }: RecordButtonProps) {
  const pulseScale = useSharedValue(1);
  const pulseOpacity = useSharedValue(0);
  const buttonScale = useSharedValue(1);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
    opacity: pulseOpacity.value,
  }));

  const buttonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  useEffect(() => {
    if (isRecording) {
      pulseScale.value = 1;
      pulseOpacity.value = 0.65;
      pulseScale.value = withRepeat(
        withTiming(1.65, { duration: 1000, easing: Easings.decelerate }),
        -1,
        false,
      );
      pulseOpacity.value = withRepeat(
        withTiming(0, { duration: 1000, easing: Easings.decelerate }),
        -1,
        false,
      );
    } else {
      cancelAnimation(pulseScale);
      cancelAnimation(pulseOpacity);
      pulseScale.value = withTiming(1, { duration: 300 });
      pulseOpacity.value = withTiming(0, { duration: 300 });
    }
  }, [isRecording, pulseOpacity, pulseScale]);

  const handlePress = () => {
    if (disabled) return;
    buttonScale.value = withSpring(0.91, Springs.snappy, () => {
      buttonScale.value = withSpring(1, Springs.bouncy);
    });
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    onPress();
  };

  const pulseColor = isRecording ? Colors.danger : Colors.primary;
  const gradientColors: [string, string] = isRecording
    ? ['#FF6B6B', Colors.danger]
    : [Colors.primaryLight, Colors.primaryDark];

  return (
    <View style={styles.container}>
      <Animated.View
        style={[styles.pulse, { backgroundColor: pulseColor }, pulseStyle]}
      />
      <Animated.View style={buttonStyle}>
        <Pressable
          onPress={handlePress}
          disabled={disabled}
          style={[styles.button, isRecording && styles.buttonRecording]}
        >
          <LinearGradient colors={gradientColors} style={styles.gradient}>
            <Ionicons
              name={isRecording ? 'stop' : 'mic'}
              size={34}
              color={Colors.textPrimary}
            />
          </LinearGradient>
        </Pressable>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: RING_SIZE,
    height: RING_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulse: {
    position: 'absolute',
    width: RING_SIZE,
    height: RING_SIZE,
    borderRadius: RING_SIZE / 2,
  },
  button: {
    width: BUTTON_SIZE,
    height: BUTTON_SIZE,
    borderRadius: BUTTON_SIZE / 2,
    borderWidth: 2,
    borderColor: Colors.primaryLight,
    overflow: 'hidden',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 14,
  },
  buttonRecording: {
    borderColor: Colors.danger,
    shadowColor: Colors.danger,
  },
  gradient: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
