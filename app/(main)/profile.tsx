import { ComingSoon } from '@/components/layout';

export default function ProfileScreen() {
  return (
    <ComingSoon
      emoji="🎓"
      title="Portofoliul tău"
      description="Profilul tău educațional, viu, care crește odată cu tine."
      features={[
        'Pasiuni, valori, stil de muncă — generate din onboarding',
        'Realizări și skills adăugate în timp',
        'Istoric Compass și reacții la cariere',
        'Export PDF pentru aplicații / scrisori',
      ]}
    />
  );
}
