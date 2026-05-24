import { useEffect, useState } from 'react';
import { Slot, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { LoadingScreen } from '@/components/layout';
import { Colors } from '@/constants';
import { authService } from '@/services/auth';
import { profileService } from '@/services/db';
import { useUserStore } from '@/store';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: Colors.background }}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <AuthGate />
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

function AuthGate() {
  const [bootstrapped, setBootstrapped] = useState(false);
  const session = useUserStore((s) => s.session);
  const loading = useUserStore((s) => s.loading);
  const hasCompletedOnboarding = useUserStore((s) => s.hasCompletedOnboarding);
  const setSession = useUserStore((s) => s.setSession);
  const setLoading = useUserStore((s) => s.setLoading);
  const completeOnboarding = useUserStore((s) => s.completeOnboarding);
  const setRole = useUserStore((s) => s.setRole);
  const setDisplayName = useUserStore((s) => s.setDisplayName);
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    let active = true;

    async function bootstrap() {
      const currentSession = await authService.getSession();
      if (!active) return;
      setSession(currentSession);
      if (currentSession?.user) {
        const profile = await profileService.getProfile(currentSession.user.id);
        if (profile && active) {
          if (profile.role) setRole(profile.role);
          if (profile.name) setDisplayName(profile.name);
          if (profile.onboarding_completed) completeOnboarding();
        }
      }
      if (active) {
        setLoading(false);
        setBootstrapped(true);
      }
    }

    void bootstrap();

    const unsubscribe = authService.onAuthStateChange((next) => {
      setSession(next);
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, [completeOnboarding, setDisplayName, setLoading, setRole, setSession]);

  useEffect(() => {
    if (!bootstrapped || loading) return;

    const first = segments[0];
    const inAuth = first === 'auth';
    const inOnboarding = first === '(onboarding)';
    const inMain = first === '(main)';
    const isSplash = first === undefined || first === 'index';

    if (!session) {
      if (!inAuth && !isSplash) {
        router.replace('/auth');
      }
      return;
    }

    if (!hasCompletedOnboarding) {
      if (!inOnboarding) {
        router.replace('/(onboarding)/intro');
      }
      return;
    }

    if (!inMain) {
      router.replace('/(main)/home');
    }
  }, [bootstrapped, hasCompletedOnboarding, loading, router, segments, session]);

  if (!bootstrapped || loading) {
    return <LoadingScreen message="Pregătim experiența ta..." />;
  }

  return <Slot />;
}
