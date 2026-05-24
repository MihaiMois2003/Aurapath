import {
  FREE_TIME_OPTIONS,
  QuestionScreen,
} from '@/components/features/onboarding';

export default function Question1() {
  return (
    <QuestionScreen
      stepIndex={0}
      storeKey="freeTime"
      title="Când ai timp liber, ce faci de obicei?"
      subtitle="Acțiunile tale spun mai mult decât cuvintele."
      options={FREE_TIME_OPTIONS}
      minSelections={2}
      nextRoute="/(onboarding)/question-2"
    />
  );
}
