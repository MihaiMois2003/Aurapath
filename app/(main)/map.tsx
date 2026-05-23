import { ComingSoon } from '@/components/layout';

export default function MapScreen() {
  return (
    <ComingSoon
      emoji="🗺️"
      title="Hartă Cluj"
      description="Școli colorate după severitatea problemelor și activități extracurriculare."
      features={[
        'Pini interactivi pentru școli (severitate 1-5)',
        'Activități extracurriculare în jurul tău',
        'Filtre după categorie, vârstă, preț',
        'Acces direct la detalii și contact',
      ]}
    />
  );
}
