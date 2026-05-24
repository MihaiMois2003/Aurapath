import {
  QuestionScreen,
  VALUES_OPTIONS,
} from '@/components/features/onboarding';

export default function Question4() {
  return (
    <QuestionScreen
      stepIndex={3}
      storeKey="values"
      title="Ce valori contează cel mai mult pentru tine?"
      subtitle="Bussola ta interioară — alege ce nu vrei să compromiți."
      options={VALUES_OPTIONS}
      minSelections={2}
      nextRoute="/(onboarding)/question-5"
    />
  );
}
