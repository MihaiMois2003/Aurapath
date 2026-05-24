import {
  QuestionScreen,
  SUBJECT_OPTIONS,
} from '@/components/features/onboarding';

export default function Question2() {
  return (
    <QuestionScreen
      stepIndex={1}
      storeKey="schoolSubjects"
      title="La ce materii ești cel mai bun sau îți plac cel mai mult?"
      subtitle="Indiferent de notă — la care îți place să te gândești?"
      options={SUBJECT_OPTIONS}
      minSelections={1}
      nextRoute="/(onboarding)/question-3"
    />
  );
}
