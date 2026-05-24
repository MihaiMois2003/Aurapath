import { useState } from 'react';
import {
  Alert,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import Ionicons from '@expo/vector-icons/Ionicons';
import {
  Badge,
  Button,
  Card,
  Container,
  FadeIn,
  PulseGlow,
  Screen,
  SlideUp,
  Spacer,
} from '@/components';
import { Colors, Radius, Spacing, Typography } from '@/constants';
import { useReports } from '@/hooks';
import { analyzeReportPhoto, type PhotoAnalysis } from '@/services/api';
import { reportService } from '@/services/db';
import { useUserStore } from '@/store';
import type { ReportCategory } from '@/types';
import { SeverityBadge } from './SeverityBadge';

const CATEGORY_LABEL: Record<ReportCategory, string> = {
  plumbing: 'Instalații',
  electrical: 'Electric',
  structural: 'Structural',
  furniture: 'Mobilier',
  sanitation: 'Igienă',
  safety: 'Siguranță',
  other: 'Altele',
};

type Phase = 'pick' | 'preview' | 'analyzing' | 'analyzed' | 'submitting' | 'done';

export function ReportContent() {
  const router = useRouter();
  const session = useUserStore((s) => s.session);
  const { createReport } = useReports();
  const [phase, setPhase] = useState<Phase>('pick');
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<PhotoAnalysis | null>(null);
  const [usedFallback, setUsedFallback] = useState(false);

  const pickFromGallery = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permisiune necesară', 'Sparked are nevoie de acces la galerie.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      base64: true,
      quality: 0.6,
      allowsEditing: false,
    });
    if (!result.canceled && result.assets[0]) {
      const asset = result.assets[0];
      setImageUri(asset.uri);
      setImageBase64(asset.base64 ?? null);
      setPhase('preview');
    }
  };

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('Permisiune necesară', 'Sparked are nevoie de acces la camera.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      base64: true,
      quality: 0.6,
    });
    if (!result.canceled && result.assets[0]) {
      const asset = result.assets[0];
      setImageUri(asset.uri);
      setImageBase64(asset.base64 ?? null);
      setPhase('preview');
    }
  };

  const analyze = async () => {
    if (!imageBase64) return;
    setPhase('analyzing');
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    const { result, usedFallback: fallback } = await analyzeReportPhoto(imageBase64);
    setAnalysis(result);
    setUsedFallback(fallback);
    setPhase('analyzed');
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const submit = async () => {
    if (!analysis || !imageBase64 || !session?.user) return;
    setPhase('submitting');
    let photoUrl = imageUri ?? '';
    const uploaded = await reportService.uploadReportPhoto(
      session.user.id,
      imageBase64,
    );
    if (uploaded) photoUrl = uploaded;

    const created = await createReport({
      photoUrl,
      description: analysis.description,
      aiSummary: analysis.aiSummary,
      severity: analysis.severity,
      category: analysis.category,
      latitude: 46.7712,
      longitude: 23.6236,
      reportedBy:
        (session.user.user_metadata?.name as string) ?? 'Anonim',
    });
    if (created) {
      void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      setPhase('done');
    } else {
      Alert.alert('Eroare', 'Nu am putut salva raportul. Încearcă din nou.');
      setPhase('analyzed');
    }
  };

  const reset = () => {
    setImageUri(null);
    setImageBase64(null);
    setAnalysis(null);
    setUsedFallback(false);
    setPhase('pick');
  };

  return (
    <Screen>
      <LinearGradient
        colors={[Colors.background, '#0E0E18', Colors.background]}
        style={StyleSheet.absoluteFill}
      />
      <View style={styles.glow} pointerEvents="none">
        <PulseGlow size={300} intensity={0.16} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Container horizontal="lg">
          <Spacer size="xl" />
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Ionicons name="chevron-back" size={22} color={Colors.textPrimary} />
            <Text style={styles.backText}>Înapoi</Text>
          </Pressable>
          <Spacer size="md" />
          <FadeIn duration={500}>
            <Text style={styles.kicker}>Photo Reporter</Text>
          </FadeIn>
          <Spacer size="sm" />
          <SlideUp delay={120} from={20}>
            <Text style={styles.title}>Raportează o problemă</Text>
          </SlideUp>
          <Spacer size="sm" />
          <FadeIn delay={260} translateY={10}>
            <Text style={styles.subtitle}>
              Fotografiază problema. AI-ul o descrie și asignează severitatea.
            </Text>
          </FadeIn>

          <Spacer size="xl" />

          {phase === 'pick' ? (
            <SlideUp delay={340} from={24}>
              <View style={styles.pickRow}>
                <PickCard
                  icon="camera"
                  label="Foto"
                  description="Folosește camera"
                  onPress={takePhoto}
                />
                <PickCard
                  icon="images"
                  label="Galerie"
                  description="Alege din galerie"
                  onPress={pickFromGallery}
                />
              </View>
            </SlideUp>
          ) : null}

          {(phase === 'preview' ||
            phase === 'analyzing' ||
            phase === 'analyzed' ||
            phase === 'submitting' ||
            phase === 'done') && imageUri ? (
            <SlideUp from={20}>
              <View style={styles.imageWrap}>
                <Image source={{ uri: imageUri }} style={styles.image} />
                {phase === 'analyzing' ? (
                  <View style={styles.imageOverlay}>
                    <Text style={styles.overlayEmoji}>✦</Text>
                    <Text style={styles.overlayText}>
                      AI-ul analizează imaginea...
                    </Text>
                  </View>
                ) : null}
              </View>
            </SlideUp>
          ) : null}

          {phase === 'preview' ? (
            <>
              <Spacer size="lg" />
              <Button label="Analizează cu AI" fullWidth onPress={analyze} />
              <Spacer size="sm" />
              <Button
                label="Schimbă imaginea"
                variant="secondary"
                fullWidth
                onPress={reset}
              />
            </>
          ) : null}

          {phase === 'analyzed' && analysis ? (
            <>
              <Spacer size="lg" />
              {usedFallback ? (
                <Badge label="Analiză locală (offline)" tone="warning" />
              ) : (
                <Badge label="Analiză AI" tone="primary" />
              )}
              <Spacer size="md" />
              <Card variant="solid" padding="lg" radius="xl" elevated>
                <SeverityBadge severity={analysis.severity} />
                <Spacer size="md" />
                <Badge
                  label={CATEGORY_LABEL[analysis.category]}
                  tone="neutral"
                />
                <Spacer size="md" />
                <Text style={styles.cardSectionLabel}>Descriere</Text>
                <Text style={styles.cardBody}>{analysis.description}</Text>
                <Spacer size="sm" />
                <Text style={styles.cardSectionLabel}>Sumar AI</Text>
                <Text style={styles.cardBody}>{analysis.aiSummary}</Text>
              </Card>
              <Spacer size="lg" />
              <Button
                label="Confirmă și trimite"
                fullWidth
                onPress={submit}
                trailingIcon={
                  <Ionicons
                    name="paper-plane"
                    size={18}
                    color={Colors.textPrimary}
                  />
                }
              />
              <Spacer size="sm" />
              <Button
                label="Refă analiza"
                variant="secondary"
                fullWidth
                onPress={analyze}
              />
            </>
          ) : null}

          {phase === 'submitting' ? (
            <>
              <Spacer size="lg" />
              <Text style={styles.subtitle}>Salvăm raportul tău...</Text>
            </>
          ) : null}

          {phase === 'done' ? (
            <>
              <Spacer size="lg" />
              <Card variant="glass" padding="lg" radius="xl">
                <Text style={styles.successEmoji}>🎉</Text>
                <Spacer size="sm" />
                <Text style={styles.successTitle}>Raport trimis!</Text>
                <Text style={styles.successBody}>
                  Mulțumim! Raportul tău contribuie la harta colectivă a Cluj-ului.
                </Text>
              </Card>
              <Spacer size="lg" />
              <Button
                label="Raportează altă problemă"
                fullWidth
                onPress={reset}
              />
              <Spacer size="sm" />
              <Button
                label="Înapoi la Home"
                variant="secondary"
                fullWidth
                onPress={() => router.replace('/(main)/home')}
              />
            </>
          ) : null}

          <Spacer size="xxxl" />
          <Spacer size="xxxl" />
        </Container>
      </ScrollView>
    </Screen>
  );
}

interface PickCardProps {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  description: string;
  onPress: () => void;
}

function PickCard({ icon, label, description, onPress }: PickCardProps) {
  return (
    <Pressable onPress={onPress} style={styles.pickCard}>
      <View style={styles.pickIconWrap}>
        <Ionicons name={icon} size={28} color={Colors.textPrimary} />
      </View>
      <Text style={styles.pickLabel}>{label}</Text>
      <Text style={styles.pickDescription}>{description}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  glow: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    paddingTop: Spacing.xxxl,
  },
  scroll: { paddingBottom: Spacing.xxxl * 2 },
  backBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  backText: {
    ...Typography.bodyEmphasis,
    color: Colors.textPrimary,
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
  pickRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  pickCard: {
    flex: 1,
    padding: Spacing.lg,
    borderRadius: Radius.xl,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.cardBorder,
    alignItems: 'center',
    gap: Spacing.sm,
  },
  pickIconWrap: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.surfaceElevated,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pickLabel: {
    ...Typography.h3,
    color: Colors.textPrimary,
  },
  pickDescription: {
    ...Typography.caption,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  imageWrap: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: Radius.xl,
    overflow: 'hidden',
    backgroundColor: Colors.card,
  },
  image: { ...StyleSheet.absoluteFillObject, width: '100%', height: '100%' },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(10, 10, 15, 0.55)',
    gap: Spacing.sm,
  },
  overlayEmoji: {
    fontSize: 48,
    color: Colors.textPrimary,
    textShadowColor: Colors.primary,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 24,
  },
  overlayText: {
    ...Typography.h3,
    color: Colors.textPrimary,
  },
  cardSectionLabel: {
    ...Typography.micro,
    color: Colors.primaryLight,
    textTransform: 'uppercase',
    marginBottom: 4,
  },
  cardBody: {
    ...Typography.body,
    color: Colors.textPrimary,
  },
  successEmoji: { fontSize: 56, textAlign: 'center' },
  successTitle: {
    ...Typography.h2,
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  successBody: {
    ...Typography.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: Spacing.sm,
  },
});
