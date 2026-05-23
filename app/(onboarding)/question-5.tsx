import {
  QuestionScreen,
  WORK_STYLE_OPTIONS,
} from '@/components/features/onboarding';

export default function Question5() {
  return (
    <QuestionScreen
      stepIndex={4}
      storeKey="workStyle"
      title="Cum îți place să lucrezi?"
      subtitle="Stilul tău natural — alege ce ți se potrivește."
      options={WORK_STYLE_OPTIONS}
      minSelections={1}
      nextRoute="/(onboarding)/processing"
    />
  );
}
