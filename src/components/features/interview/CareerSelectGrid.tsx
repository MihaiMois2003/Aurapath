import { Pressable, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Colors, Radius, Spacing, Springs, Typography } from '@/constants';

export type Career = {
  name: string;
  emoji: string;
  color: string;
};

export const CAREERS: Career[] = [
  { name: 'Programator', emoji: '💻', color: Colors.primary },
  { name: 'Medic', emoji: '🩺', color: Colors.success },
  { name: 'Designer', emoji: '🎨', color: Colors.accent },
  { name: 'Antreprenor', emoji: '🚀', color: Colors.warning },
  { name: 'Profesor', emoji: '📚', color: '#60A5FA' },
  { name: 'Inginer', emoji: '⚙️', color: '#F97316' },
  { name: 'Avocat', emoji: '⚖️', color: Colors.glow },
  { name: 'Arhitect', emoji: '🏗️', color: '#34D399' },
];

export const CAREER_FIRST_QUESTION: Record<string, string> = {
  Programator: 'De ce vrei să devii programator și ce te-a atras spre lumea tech?',
  Medic: 'Ce te-a determinat să alegi medicina și cum gestionezi situațiile cu presiune emoțională?',
  Designer: 'Cum arată procesul tău creativ și ce proiect ești cel mai mândru că ai realizat?',
  Antreprenor: 'Ce problemă vrei să rezolvi cu afacerea ta și de ce crezi că tu ești persoana potrivită?',
  Profesor: 'De ce ai ales să lucrezi cu tineri și cum ai gestiona un elev dezinteresat de materie?',
  Inginer: 'Ce te fascinează la modul în care funcționează lucrurile și descrie un proiect tehnic personal.',
  Avocat: 'Ce te-a atras spre drept și descrie o situație în care ai apărat ceva în care credeai cu tărie.',
  Arhitect: 'Cum echilibrezi esteticul cu funcționalul și ce clădire din Cluj te inspiră cel mai mult?',
};

interface CareerChipProps {
  career: Career;
  selected: boolean;
  onSelect: (career: Career) => void;
}

function CareerChip({ career, selected, onSelect }: CareerChipProps) {
  const scale = useSharedValue(1);

  const animStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    scale.value = withSpring(0.93, Springs.snappy, () => {
      scale.value = withSpring(1, Springs.bouncy);
    });
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onSelect(career);
  };

  return (
    <Animated.View style={[styles.chipWrap, animStyle]}>
      <Pressable
        onPress={handlePress}
        style={[
          styles.chip,
          selected && {
            borderColor: career.color,
            backgroundColor: `${career.color}15`,
          },
        ]}
      >
        <Text style={styles.emoji}>{career.emoji}</Text>
        <Text style={[styles.name, selected && { color: career.color }]}>
          {career.name}
        </Text>
      </Pressable>
    </Animated.View>
  );
}

interface CareerSelectGridProps {
  selected: Career | null;
  onSelect: (career: Career) => void;
}

export function CareerSelectGrid({ selected, onSelect }: CareerSelectGridProps) {
  return (
    <View style={styles.grid}>
      {CAREERS.map((c) => (
        <CareerChip
          key={c.name}
          career={c}
          selected={selected?.name === c.name}
          onSelect={onSelect}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  chipWrap: {
    width: '48.5%',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.md - 2,
    paddingHorizontal: Spacing.md,
    borderRadius: Radius.lg,
    borderWidth: 1,
    borderColor: Colors.glassBorder,
    backgroundColor: Colors.card,
  },
  emoji: {
    fontSize: 22,
  },
  name: {
    ...Typography.bodyEmphasis,
    color: Colors.textSecondary,
    flex: 1,
  },
});
