import {
  PASSION_OPTIONS,
  QuestionScreen,
} from '@/components/features/onboarding';

export default function Question3() {
  return (
    <QuestionScreen
      stepIndex={2}
      storeKey="passions"
      title="Ce te aprinde? Ce îți dă energie?"
      subtitle="Verbele tale — ce vrei să faci, nu doar să vezi."
      options={PASSION_OPTIONS}
      minSelections={2}
      nextRoute="/(onboarding)/question-4"
    />
  );
}
