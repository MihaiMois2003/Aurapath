import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import Ionicons from '@expo/vector-icons/Ionicons';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import {
  Colors,
  Radius,
  Spacing,
  Springs,
  Typography,
} from '@/constants';

type IoniconName = React.ComponentProps<typeof Ionicons>['name'];

const TAB_META: Record<string, { label: string; icon: IoniconName }> = {
  home: { label: 'Acasă', icon: 'home' },
  compass: { label: 'Compass', icon: 'compass' },
  map: { label: 'Hartă', icon: 'map' },
  report: { label: 'Report', icon: 'camera' },
  profile: { label: 'Profil', icon: 'person' },
};

export function TabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  return (
    <View style={styles.wrapper} pointerEvents="box-none">
      <BlurView intensity={48} tint="dark" style={styles.blur}>
        <View style={styles.row}>
          {state.routes.map((route, index) => {
            const focused = state.index === index;
            const meta = TAB_META[route.name] ?? {
              label: route.name,
              icon: 'ellipse-outline' as IoniconName,
            };
            const { options } = descriptors[route.key];

            const onPress = () => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              if (!focused && !event.defaultPrevented) {
                void Haptics.selectionAsync();
                navigation.navigate(route.name);
              }
            };

            return (
              <TabItem
                key={route.key}
                focused={focused}
                label={meta.label}
                icon={meta.icon}
                onPress={onPress}
                accessibilityLabel={options.tabBarAccessibilityLabel ?? meta.label}
              />
            );
          })}
        </View>
      </BlurView>
    </View>
  );
}

interface TabItemProps {
  focused: boolean;
  label: string;
  icon: IoniconName;
  onPress: () => void;
  accessibilityLabel: string;
}

function TabItem({
  focused,
  label,
  icon,
  onPress,
  accessibilityLabel,
}: TabItemProps) {
  const scale = useSharedValue(focused ? 1 : 0.92);
  const tint = useSharedValue(focused ? 1 : 0);

  scale.value = withSpring(focused ? 1 : 0.92, Springs.snappy);
  tint.value = withTiming(focused ? 1 : 0, { duration: 220 });

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <Pressable
      accessibilityRole="tab"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected: focused }}
      onPress={onPress}
      style={styles.item}
    >
      <Animated.View style={[styles.iconWrap, focused && styles.iconActive, iconStyle]}>
        <Ionicons
          name={icon}
          size={22}
          color={focused ? Colors.textPrimary : Colors.textMuted}
        />
      </Animated.View>
      <Text
        style={[styles.label, focused ? styles.labelActive : undefined]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: Spacing.lg,
    right: Spacing.lg,
    bottom: Spacing.lg,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.45,
    shadowRadius: 20,
    elevation: 16,
  },
  blur: {
    backgroundColor: 'rgba(20, 20, 30, 0.55)',
  },
  row: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.sm + 2,
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xs,
    gap: 2,
  },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconActive: {
    backgroundColor: 'rgba(108, 99, 255, 0.22)',
  },
  label: {
    ...Typography.micro,
    color: Colors.textMuted,
  },
  labelActive: {
    color: Colors.textPrimary,
  },
});
