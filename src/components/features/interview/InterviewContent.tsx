import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  AudioModule,
  RecordingPresets,
  setAudioModeAsync,
  useAudioRecorder,
  useAudioRecorderState,
} from 'expo-audio';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { Button, Card } from '@/components/ui';
import { Screen } from '@/components/layout';
import { Colors, Easings, Spacing, Typography } from '@/constants';
import { analyzeInterview, transcribeRecording, type InterviewAnalysis } from '@/services/api';
import {
  CAREER_FIRST_QUESTION,
  CareerSelectGrid,
  FeedbackCard,
  RecordButton,
  SparkScoreReveal,
  type Career,
} from '.';

type Phase =
  | { kind: 'select' }
  | { kind: 'question'; career: Career; question: string }
  | { kind: 'recording'; career: Career; question: string }
  | { kind: 'processing' }
  | { kind: 'results'; analysis: InterviewAnalysis; career: Career; nextQuestion: string };

function formatTimer(ms: number) {
  const total = Math.floor(ms / 1000);
  const m = Math.floor(total / 60).toString().padStart(2, '0');
  const s = (total % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

export function InterviewContent() {
  const router = useRouter();
  const audioRecorder = useAudioRecorder(RecordingPresets.HIGH_QUALITY);
  const recorderState = useAudioRecorderState(audioRecorder);

  const [phase, setPhase] = useState<Phase>({ kind: 'select' });
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);
  const phaseRef = useRef(phase);
  phaseRef.current = phase;

  useEffect(() => {
    void (async () => {
      const status = await AudioModule.requestRecordingPermissionsAsync();
      if (!status.granted) return;
      await setAudioModeAsync({ playsInSilentMode: true, allowsRecording: true });
    })();
  }, []);

  const processRecording = useCallback(
    async (uri: string, career: Career, question: string) => {
      setPhase({ kind: 'processing' });
      try {
        const { transcript, metrics } = await transcribeRecording(uri);
        const analysis = await analyzeInterview({
          careerName: career.name,
          question,
          transcript,
          metrics,
        });
        setPhase({ kind: 'results', analysis, career, nextQuestion: analysis.nextQuestion });
      } catch {
        setPhase({ kind: 'question', career, question });
      }
    },
    [],
  );

  const handleStop = useCallback(
    async (career: Career, question: string) => {
      await audioRecorder.stop();
      const uri = audioRecorder.uri;
      if (!uri) {
        setPhase({ kind: 'question', career, question });
        return;
      }
      await processRecording(uri, career, question);
    },
    [audioRecorder, processRecording],
  );

  useEffect(() => {
    if (recorderState.durationMillis >= 60_000 && recorderState.isRecording) {
      const cur = phaseRef.current;
      if (cur.kind !== 'recording') return;
      void handleStop(cur.career, cur.question);
    }
  }, [recorderState.durationMillis, recorderState.isRecording, handleStop]);

  const handleStartInterview = () => {
    if (!selectedCareer) return;
    const question =
      CAREER_FIRST_QUESTION[selectedCareer.name] ??
      `De ce vrei să devii ${selectedCareer.name}?`;
    setPhase({ kind: 'question', career: selectedCareer, question });
  };

  const handleRecordPress = () => {
    const cur = phaseRef.current;
    if (cur.kind === 'question') {
      void (async () => {
        await audioRecorder.prepareToRecordAsync();
        audioRecorder.record();
        setPhase({ kind: 'recording', career: cur.career, question: cur.question });
      })();
    } else if (cur.kind === 'recording') {
      void handleStop(cur.career, cur.question);
    }
  };

  const handleNextQuestion = () => {
    const cur = phaseRef.current;
    if (cur.kind !== 'results') return;
    setPhase({ kind: 'question', career: cur.career, question: cur.nextQuestion });
  };

  const handleRestart = () => {
    setPhase({ kind: 'select' });
    setSelectedCareer(null);
  };

  const handleBack = () => {
    if (phase.kind === 'select') router.back();
    else handleRestart();
  };

  return (
    <Screen>
      <LinearGradient
        colors={[Colors.background, '#0E0E18', Colors.background]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />
      <Header onBack={handleBack} />

      {phase.kind === 'select' && (
        <SelectPhase
          selected={selectedCareer}
          onSelect={setSelectedCareer}
          onStart={handleStartInterview}
        />
      )}

      {(phase.kind === 'question' || phase.kind === 'recording') && (
        <QuestionPhase
          career={phase.career}
          question={phase.question}
          isRecording={phase.kind === 'recording'}
          durationMillis={recorderState.durationMillis}
          onRecordPress={handleRecordPress}
        />
      )}

      {phase.kind === 'processing' && <ProcessingPhase />}

      {phase.kind === 'results' && (
        <ResultsPhase
          analysis={phase.analysis}
          onNextQuestion={handleNextQuestion}
          onRestart={handleRestart}
        />
      )}
    </Screen>
  );
}

function Header({ onBack }: { onBack: () => void }) {
  return (
    <View style={styles.header}>
      <View style={styles.backButton}>
        <Ionicons
          name="chevron-back"
          size={26}
          color={Colors.textPrimary}
          onPress={onBack}
        />
      </View>
      <Text style={styles.headerTitle}>Spark Interview</Text>
      <View style={styles.headerRight} />
    </View>
  );
}

function SelectPhase({
  selected,
  onSelect,
  onStart,
}: {
  selected: Career | null;
  onSelect: (c: Career) => void;
  onStart: () => void;
}) {
  return (
    <ScrollView
      contentContainerStyle={styles.selectScroll}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.phaseTitle}>Alege o carieră</Text>
      <Text style={styles.phaseSubtitle}>
        Vei fi întrebat ca într-un interviu real. AI-ul analizează conținutul și
        modul în care vorbești.
      </Text>

      <View style={styles.spacerMd} />
      <CareerSelectGrid selected={selected} onSelect={onSelect} />

      <View style={styles.spacerXl} />
      <Button
        label="Începe interviul"
        fullWidth
        disabled={selected === null}
        onPress={onStart}
        trailingIcon={
          <Ionicons name="arrow-forward" size={18} color={Colors.textPrimary} />
        }
      />
      <View style={styles.spacerXxl} />
    </ScrollView>
  );
}

function QuestionPhase({
  career,
  question,
  isRecording,
  durationMillis,
  onRecordPress,
}: {
  career: Career;
  question: string;
  isRecording: boolean;
  durationMillis: number;
  onRecordPress: () => void;
}) {
  return (
    <View style={styles.questionContainer}>
      <View style={styles.careerBadge}>
        <Text style={styles.careerEmoji}>{career.emoji}</Text>
        <Text style={[styles.careerName, { color: career.color }]}>{career.name}</Text>
      </View>

      <View style={styles.spacerMd} />

      <Card variant="glass" padding="lg" radius="xl">
        <Text style={styles.questionText}>{question}</Text>
      </Card>

      <View style={styles.recordArea}>
        {isRecording ? (
          <>
            <Text style={styles.timer}>{formatTimer(durationMillis)}</Text>
            <Text style={styles.timerHint}>
              {durationMillis >= 50_000 ? '⚠️ Se oprește automat în curând' : 'Înregistrează răspunsul tău...'}
            </Text>
          </>
        ) : (
          <Text style={styles.recordHint}>Apasă pentru a răspunde</Text>
        )}

        <View style={styles.spacerMd} />
        <RecordButton isRecording={isRecording} onPress={onRecordPress} />
        <View style={styles.spacerSm} />
        <Text style={styles.maxHint}>Max 60 secunde</Text>
      </View>
    </View>
  );
}

function ProcessingPhase() {
  const pulse = useSharedValue(0.85);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value }],
    opacity: 0.5 + pulse.value * 0.5,
  }));

  pulse.value = withRepeat(
    withSequence(
      withTiming(1, { duration: 800, easing: Easings.decelerate }),
      withTiming(0.85, { duration: 800, easing: Easings.accelerate }),
    ),
    -1,
    false,
  );

  return (
    <View style={styles.centeredFill}>
      <Animated.View style={pulseStyle}>
        <Text style={styles.processingEmoji}>⚡</Text>
      </Animated.View>
      <View style={styles.spacerMd} />
      <Text style={styles.processingTitle}>Spark analizează...</Text>
      <Text style={styles.processingSubtitle}>
        Transcriere + feedback personalizat
      </Text>
      <View style={styles.spacerMd} />
      <ActivityIndicator color={Colors.primary} />
    </View>
  );
}

function ResultsPhase({
  analysis,
  onNextQuestion,
  onRestart,
}: {
  analysis: InterviewAnalysis;
  onNextQuestion: () => void;
  onRestart: () => void;
}) {
  return (
    <ScrollView
      contentContainerStyle={styles.resultsScroll}
      showsVerticalScrollIndicator={false}
    >
      <SparkScoreReveal score={analysis.sparkScore} confidence={analysis.confidence} />

      <View style={styles.spacerXl} />
      <FeedbackCard analysis={analysis} />

      <View style={styles.spacerXl} />
      <Button
        label="Întrebarea următoare"
        fullWidth
        onPress={onNextQuestion}
        trailingIcon={
          <Ionicons name="arrow-forward" size={18} color={Colors.textPrimary} />
        }
      />
      <View style={styles.spacerSm} />
      <Button
        label="Schimbă cariera"
        variant="secondary"
        fullWidth
        onPress={onRestart}
      />
      <View style={styles.spacerXxl} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  headerTitle: {
    ...Typography.h3,
    color: Colors.textPrimary,
    flex: 1,
    textAlign: 'center',
  },
  headerRight: { width: 40 },

  selectScroll: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  phaseTitle: {
    ...Typography.h2,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  phaseSubtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    lineHeight: 24,
  },

  questionContainer: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
  },
  careerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
  },
  careerEmoji: { fontSize: 24 },
  careerName: {
    ...Typography.h3,
  },
  questionText: {
    ...Typography.h3,
    color: Colors.textPrimary,
    lineHeight: 30,
  },
  recordArea: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 0,
  },
  timer: {
    fontSize: 44,
    fontWeight: '800',
    color: Colors.danger,
    letterSpacing: -1,
    lineHeight: 50,
  },
  timerHint: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginTop: 4,
  },
  recordHint: {
    ...Typography.bodyEmphasis,
    color: Colors.textMuted,
  },
  maxHint: {
    ...Typography.micro,
    color: Colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  centeredFill: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  processingEmoji: {
    fontSize: 56,
  },
  processingTitle: {
    ...Typography.h2,
    color: Colors.textPrimary,
    marginTop: Spacing.md,
  },
  processingSubtitle: {
    ...Typography.body,
    color: Colors.textSecondary,
  },

  resultsScroll: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    alignItems: 'center',
  },

  spacerSm: { height: Spacing.sm },
  spacerMd: { height: Spacing.md },
  spacerXl: { height: Spacing.xl },
  spacerXxl: { height: Spacing.xxl },
});
