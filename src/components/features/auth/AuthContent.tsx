import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Button,
  Container,
  FadeIn,
  PulseGlow,
  Screen,
  SlideUp,
  Spacer,
} from '@/components';
import { Colors, Spacing, Typography } from '@/constants';
import { useUserStore } from '@/store';
import type { UserRole } from '@/types';
import { RoleCard } from './RoleCard';

const ROLES: Array<{
  role: UserRole;
  title: string;
  description: string;
  emoji: string;
}> = [
  {
    role: 'student',
    title: 'Sunt elev',
    description: 'Descoperă cariere care ți se potrivesc cu adevărat',
    emoji: '🎓',
  },
  {
    role: 'parent',
    title: 'Sunt părinte',
    description: 'Ghidează-ți copilul cu insighturi personalizate',
    emoji: '👨‍👩‍👧',
  },
];

export function AuthContent() {
  const router = useRouter();
  const setRole = useUserStore((s) => s.setRole);
  const [pendingRole, setPendingRole] = useState<UserRole | null>(null);

  const handleContinue = () => {
    if (!pendingRole) return;
    setRole(pendingRole);
    router.push('/(onboarding)/intro');
  };

  return (
    <Screen>
      <LinearGradient
        colors={[Colors.background, '#0F0F1A', Colors.background]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.glowLayer} pointerEvents="none">
        <PulseGlow size={360} color={Colors.primary} intensity={0.18} />
      </View>

      <Container horizontal="lg" style={styles.body}>
        <Spacer size="xxl" />
        <FadeIn duration={500}>
          <Text style={styles.kicker}>Bine ai venit</Text>
        </FadeIn>
        <Spacer size="sm" />
        <SlideUp delay={120} from={20}>
          <Text style={styles.title}>Cine ești{'\n'}tu astăzi?</Text>
        </SlideUp>
        <Spacer size="md" />
        <FadeIn delay={260} translateY={10}>
          <Text style={styles.subtitle}>
            Răspunsul tău personalizează tot ce vei vedea în Sparked.
          </Text>
        </FadeIn>

        <Spacer size="xxl" />

        <View style={styles.cards}>
          {ROLES.map((option, idx) => (
            <SlideUp key={option.role} delay={420 + idx * 140} from={28}>
              <RoleCard
                role={option.role}
                title={option.title}
                description={option.description}
                emoji={option.emoji}
                selected={pendingRole === option.role}
                onPress={() => setPendingRole(option.role)}
              />
            </SlideUp>
          ))}
        </View>

        <Spacer flex={1} />

        <SlideUp delay={760} from={24}>
          <Button
            label="Continuă"
            fullWidth
            disabled={pendingRole === null}
            onPress={handleContinue}
          />
        </SlideUp>
        <Spacer size="lg" />
      </Container>
    </Screen>
  );
}

const styles = StyleSheet.create({
  glowLayer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingTop: Spacing.xxxl,
  },
  body: {
    flex: 1,
  },
  kicker: {
    ...Typography.micro,
    color: Colors.primaryLight,
    textTransform: 'uppercase',
  },
  title: {
    ...Typography.h1,
    color: Colors.textPrimary,
  },
  subtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
  },
  cards: {
    gap: Spacing.md,
  },
});
