import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {
  Button,
  Container,
  FadeIn,
  Input,
  PulseGlow,
  Screen,
  SlideUp,
  Spacer,
} from '@/components';
import { Colors, Radius, Spacing, Typography } from '@/constants';
import { useAuth } from '@/hooks';
import type { UserRole } from '@/types';
import { RoleCard } from './RoleCard';

type Mode = 'login' | 'register';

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
  const { signIn, signUp, error, busy, clearError } = useAuth();
  const [mode, setMode] = useState<Mode>('register');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setLocalError(null);
    clearError();
    if (mode === 'register') {
      if (!name.trim() || name.length < 2) {
        setLocalError('Te rugăm să introduci numele tău.');
        return;
      }
      if (!role) {
        setLocalError('Alege un rol pentru a continua.');
        return;
      }
    }
    if (!email.includes('@')) {
      setLocalError('Email invalid.');
      return;
    }
    if (password.length < 6) {
      setLocalError('Parola trebuie să aibă cel puțin 6 caractere.');
      return;
    }
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    let success = false;
    if (mode === 'register' && role) {
      success = await signUp(email, password, name.trim(), role);
      if (success) router.replace('/(onboarding)/intro');
    } else {
      success = await signIn(email, password);
      // Root layout's AuthGate handles routing on successful sign-in
    }
    if (!success) {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  };

  const isRegister = mode === 'register';
  const displayedError = localError ?? error;

  return (
    <Screen withSafeArea={false}>
      <LinearGradient
        colors={[Colors.background, '#0F0F1A', Colors.background]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.glow} pointerEvents="none">
        <PulseGlow size={360} intensity={0.18} />
      </View>

      <KeyboardAvoidingView
        style={styles.kav}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <Container horizontal="lg">
            <Spacer size="xxxl" />
            <FadeIn duration={500}>
              <Text style={styles.kicker}>Bine ai venit</Text>
            </FadeIn>
            <Spacer size="sm" />
            <SlideUp delay={120} from={20}>
              <Text style={styles.title}>
                {isRegister ? 'Cine ești tu?' : 'Bine ai revenit'}
              </Text>
            </SlideUp>
            <Spacer size="md" />
            <FadeIn delay={260} translateY={10}>
              <Text style={styles.subtitle}>
                {isRegister
                  ? 'Creează un cont în 30 de secunde și descoperă cariere care ți se potrivesc.'
                  : 'Continuă unde ai rămas.'}
              </Text>
            </FadeIn>

            <Spacer size="xl" />

            <ModeToggle mode={mode} onChange={setMode} />

            <Spacer size="xl" />

            <View style={styles.form}>
              {isRegister ? (
                <SlideUp delay={140} from={20}>
                  <Input
                    label="Nume"
                    placeholder="Numele tău"
                    value={name}
                    onChangeText={setName}
                    autoCapitalize="words"
                    autoComplete="name"
                  />
                </SlideUp>
              ) : null}
              <SlideUp delay={200} from={20}>
                <Input
                  label="Email"
                  placeholder="tu@example.ro"
                  value={email}
                  onChangeText={(v) => setEmail(v.trim().toLowerCase())}
                  autoCapitalize="none"
                  autoComplete="email"
                  keyboardType="email-address"
                />
              </SlideUp>
              <SlideUp delay={260} from={20}>
                <Input
                  label="Parolă"
                  placeholder="Minim 6 caractere"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  autoComplete={isRegister ? 'new-password' : 'password'}
                />
              </SlideUp>
            </View>

            {isRegister ? (
              <>
                <Spacer size="lg" />
                <Text style={styles.sectionLabel}>Alege rolul tău</Text>
                <Spacer size="sm" />
                <View style={styles.roles}>
                  {ROLES.map((option, idx) => (
                    <SlideUp
                      key={option.role}
                      delay={320 + idx * 100}
                      from={24}
                    >
                      <RoleCard
                        role={option.role}
                        title={option.title}
                        description={option.description}
                        emoji={option.emoji}
                        selected={role === option.role}
                        onPress={() => setRole(option.role)}
                      />
                    </SlideUp>
                  ))}
                </View>
              </>
            ) : null}

            {displayedError ? (
              <>
                <Spacer size="md" />
                <View style={styles.errorBanner}>
                  <Text style={styles.errorText}>{displayedError}</Text>
                </View>
              </>
            ) : null}

            <Spacer size="xl" />
            <Button
              label={
                busy
                  ? '...'
                  : isRegister
                  ? 'Creează contul'
                  : 'Intră în cont'
              }
              fullWidth
              disabled={busy}
              loading={busy}
              onPress={handleSubmit}
            />
            <Spacer size="lg" />
            <FadeIn delay={420} translateY={6}>
              <Text style={styles.footnote}>
                {isRegister
                  ? 'Continuând, accepți politica de confidențialitate Sparked.'
                  : 'Ai uitat parola? Apasă lung pe email-ul tău (în curând).'}
              </Text>
            </FadeIn>
            <Spacer size="xl" />
          </Container>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

interface ModeToggleProps {
  mode: Mode;
  onChange: (mode: Mode) => void;
}

function ModeToggle({ mode, onChange }: ModeToggleProps) {
  const isRegister = mode === 'register';
  const [trackWidth, setTrackWidth] = useState(0);
  const offset = useSharedValue(isRegister ? 0 : 1);
  offset.value = withTiming(isRegister ? 0 : 1, { duration: 220 });

  const indicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.value * (trackWidth / 2) }],
  }));

  return (
    <View
      style={styles.toggle}
      onLayout={(e) => setTrackWidth(e.nativeEvent.layout.width - 8)}
    >
      <Animated.View style={[styles.toggleIndicator, indicatorStyle]}>
        <LinearGradient
          colors={[Colors.primaryLight, Colors.primary]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
      <Pressable
        style={styles.toggleOption}
        onPress={() => {
          void Haptics.selectionAsync();
          onChange('register');
        }}
      >
        <Text
          style={[
            styles.toggleLabel,
            isRegister && styles.toggleLabelActive,
          ]}
        >
          Cont nou
        </Text>
      </Pressable>
      <Pressable
        style={styles.toggleOption}
        onPress={() => {
          void Haptics.selectionAsync();
          onChange('login');
        }}
      >
        <Text
          style={[
            styles.toggleLabel,
            !isRegister && styles.toggleLabelActive,
          ]}
        >
          Am cont
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  glow: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    paddingTop: Spacing.xxxl,
  },
  kav: { flex: 1 },
  scroll: { paddingBottom: Spacing.xxl },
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
  toggle: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: Radius.pill,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    padding: 4,
    width: '100%',
    position: 'relative',
    overflow: 'hidden',
  },
  toggleIndicator: {
    position: 'absolute',
    top: 4,
    bottom: 4,
    left: 4,
    width: '50%',
    borderRadius: Radius.pill,
    overflow: 'hidden',
  },
  toggleOption: {
    flex: 1,
    paddingVertical: Spacing.sm + 2,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  toggleLabel: {
    ...Typography.bodyEmphasis,
    color: Colors.textSecondary,
  },
  toggleLabelActive: {
    color: Colors.textPrimary,
  },
  form: { gap: Spacing.md },
  sectionLabel: {
    ...Typography.micro,
    color: Colors.primaryLight,
    textTransform: 'uppercase',
  },
  roles: { gap: Spacing.sm + 4 },
  errorBanner: {
    backgroundColor: 'rgba(239, 68, 68, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(239, 68, 68, 0.4)',
    borderRadius: Radius.lg,
    padding: Spacing.md,
  },
  errorText: {
    ...Typography.caption,
    color: Colors.danger,
  },
  footnote: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
  },
});
