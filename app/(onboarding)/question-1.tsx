import {
  PASSION_OPTIONS,
  QuestionScreen,
} from '@/components/features/onboarding';

export default function Question1() {
  return (
    <QuestionScreen
      stepIndex={0}
      storeKey="passions"
      title="Ce te pasionează?"
      subtitle="Alege tot ce te entuziasmează — fără filtre."
      options={PASSION_OPTIONS}
      minSelections={2}
      nextRoute="/(onboarding)/question-2"
    />
  );
}
