import { StyleSheet, View, type ViewStyle } from 'react-native';
import { Spacing } from '@/constants';
import { ActivityChip } from './ActivityChip';

export interface ChipOption {
  id: string;
  label: string;
  emoji?: string;
}

interface ActivityGridProps {
  options: ChipOption[];
  selected: string[];
  onToggle: (id: string) => void;
  style?: ViewStyle;
}

export function ActivityGrid({
  options,
  selected,
  onToggle,
  style,
}: ActivityGridProps) {
  return (
    <View style={[styles.grid, style]}>
      {options.map((option) => (
        <ActivityChip
          key={option.id}
          label={option.label}
          emoji={option.emoji}
          selected={selected.includes(option.id)}
          onPress={() => onToggle(option.id)}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm + 2,
    justifyContent: 'center',
  },
});
