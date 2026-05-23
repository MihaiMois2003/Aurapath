import {
  QuestionScreen,
  VALUES_OPTIONS,
} from '@/components/features/onboarding';

export default function Question4() {
  return (
    <QuestionScreen
      stepIndex={3}
      storeKey="values"
      title="Ce contează pentru tine?"
      subtitle="Valorile tale ne ajută să găsim cariere aliniate cu tine."
      options={VALUES_OPTIONS}
      minSelections={2}
      nextRoute="/(onboarding)/question-5"
    />
  );
}
