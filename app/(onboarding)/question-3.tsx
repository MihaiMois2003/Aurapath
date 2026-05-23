import {
  FREE_TIME_OPTIONS,
  QuestionScreen,
} from '@/components/features/onboarding';

export default function Question3() {
  return (
    <QuestionScreen
      stepIndex={2}
      storeKey="freeTime"
      title="Ce faci în timpul liber?"
      subtitle="Acțiunile tale spun mai mult decât cuvintele."
      options={FREE_TIME_OPTIONS}
      minSelections={2}
      nextRoute="/(onboarding)/question-4"
    />
  );
}
