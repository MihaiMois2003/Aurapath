import { ComingSoon } from '@/components/layout';

export default function ReportScreen() {
  return (
    <ComingSoon
      emoji="📸"
      title="Photo Reporter"
      description="Fotografiază probleme din școala ta. AI-ul le descrie și asignează severitatea 1-5."
      features={[
        'Camera nativă cu UI premium',
        'Analiză AI a imaginii în timp real',
        'Severitate automată 1-5 cu motivație',
        'Localizare geografică automată',
      ]}
    />
  );
}
