import { ComingSoon } from '@/components/layout';

export default function CompassScreen() {
  return (
    <ComingSoon
      emoji="🧭"
      title="Career Compass"
      description="Cariere generate de AI, în funcție de profilul tău unic."
      features={[
        'Carduri swipe-able cu cariere recomandate',
        'Reacții: îmi place, curios, treci mai departe',
        'Skills, salariu mediu, perspective de creștere',
        '„O zi din viața" — micropovești captivante',
      ]}
    />
  );
}
