import type {
  CareerCard,
  OnboardingAnswers,
  RiasecDimension,
  RiasecProfile,
} from '@/types';

export const MOCK_CAREERS: CareerCard[] = [
  {
    id: 'mock-car-1',
    title: 'Sound Designer',
    tagline: 'Creezi atmosfera invizibilă a filmelor și jocurilor',
    description:
      'Sunetul e jumătate din emoția unei scene. Tu construiești această jumătate — fiecare pas, fiecare ușă, fiecare respirație. Lucrezi în studio cu microfoane, sintetizatoare și software, transformând tăcerea în atmosferă.',
    matchScore: 92,
    emoji: '🎧',
    gradient: ['#FF6584', '#6C63FF'],
    skills: [
      { name: 'Creativitate auditivă', matchLevel: 9 },
      { name: 'Pro Tools / Logic', matchLevel: 7 },
      { name: 'Atenție la detaliu', matchLevel: 10 },
      { name: 'Lucru în echipă', matchLevel: 6 },
    ],
    dayInTheLife: [
      '09:00 — Citești scriptul scenei la care lucrezi azi.',
      '11:00 — Înregistrezi sunete foley: pași, frunze, lichide.',
      '14:00 — Editezi și mixezi sunetul în studio.',
      '17:00 — Prezinți rezultatul regizorului și ajustezi.',
    ],
    averageSalaryRon: 7500,
    growthOutlook: 'high',
    relatedFields: ['Film', 'Gaming', 'Podcast', 'VR/AR'],
  },
  {
    id: 'mock-car-2',
    title: 'UX Researcher',
    tagline: 'Descoperi de ce oamenii folosesc (sau nu) o aplicație',
    description:
      'Ești detectivul produselor digitale. Vorbești cu utilizatori, observi cum interacționează, găsești frustrările ascunse și aduci insighturile către echipa de design. Fără tine, produsele se construiesc pe presupuneri.',
    matchScore: 87,
    emoji: '🔍',
    gradient: ['#8B85FF', '#4ADE80'],
    skills: [
      { name: 'Empatie', matchLevel: 10 },
      { name: 'Comunicare', matchLevel: 9 },
      { name: 'Analiză date', matchLevel: 7 },
      { name: 'Scriere structurată', matchLevel: 8 },
    ],
    dayInTheLife: [
      '09:00 — Interviuri cu 3 utilizatori (online).',
      '12:00 — Transcrieri și notițe-cheie.',
      '14:00 — Workshop cu designerii: ce am învățat?',
      '16:00 — Pregătești ghidul pentru interviurile de mâine.',
    ],
    averageSalaryRon: 9500,
    growthOutlook: 'explosive',
    relatedFields: ['Design', 'Tech', 'Marketing', 'Antropologie'],
  },
  {
    id: 'mock-car-3',
    title: 'Cercetător de mediu',
    tagline: 'Cifrele tale schimbă politicile de mediu',
    description:
      'Mergi pe teren, colectezi probe, lucrezi în laborator și publici cercetări care influențează decizii reale. Combini știința cu impactul — fiecare studiu poate proteja un râu, o pădure, o specie.',
    matchScore: 84,
    emoji: '🌿',
    gradient: ['#4ADE80', '#A3E635'],
    skills: [
      { name: 'Biologie / Chimie', matchLevel: 9 },
      { name: 'Lucru pe teren', matchLevel: 8 },
      { name: 'Analiză statistică', matchLevel: 7 },
      { name: 'Scriere științifică', matchLevel: 8 },
    ],
    dayInTheLife: [
      '07:00 — Plecare pe teren cu echipa.',
      '10:00 — Colectezi probe de apă și sol.',
      '14:00 — Înapoi la laborator, începi analiza.',
      '17:00 — Lucrezi la articolul pentru jurnal.',
    ],
    averageSalaryRon: 5800,
    growthOutlook: 'high',
    relatedFields: ['Biologie', 'Geografie', 'Politici Publice'],
  },
  {
    id: 'mock-car-4',
    title: 'Game Narrative Designer',
    tagline: 'Scrii poveștile pe care milioane le vor trăi',
    description:
      'Ești scriitor, regizor și arhitect — toate într-unul. Creezi lumi, personaje, dialoguri ramificate și quest-uri. Lucrezi cu programatori, artiști și designeri ca jucătorii să simtă că poveștile lor contează.',
    matchScore: 89,
    emoji: '🎮',
    gradient: ['#FBBF24', '#FF6584'],
    skills: [
      { name: 'Scriere creativă', matchLevel: 10 },
      { name: 'Game design', matchLevel: 7 },
      { name: 'Worldbuilding', matchLevel: 9 },
      { name: 'Lucru cross-funcțional', matchLevel: 7 },
    ],
    dayInTheLife: [
      '10:00 — Brainstorming cu game director despre arcul poveștii.',
      '12:00 — Scrii dialoguri pentru un NPC nou.',
      '15:00 — Joci playtest și ajustezi twist-urile.',
      '17:00 — Documentezi structura quest-ului următor.',
    ],
    averageSalaryRon: 8200,
    growthOutlook: 'explosive',
    relatedFields: ['Gaming', 'Literatură', 'Film', 'Animație'],
  },
  {
    id: 'mock-car-5',
    title: 'Psiholog sportiv',
    tagline: 'Mentalul unui campion = jumătate din victorie',
    description:
      'Lucrezi cu sportivi de performanță și echipe să-și antreneze mintea: focus, reziliență, recuperare după eșec. Sesiunile tale individuale și de grup decid finale câștigate sau pierdute.',
    matchScore: 81,
    emoji: '🧠',
    gradient: ['#A78BFA', '#6C63FF'],
    skills: [
      { name: 'Psihologie clinică', matchLevel: 9 },
      { name: 'Comunicare', matchLevel: 10 },
      { name: 'Înțelegere sportivă', matchLevel: 7 },
      { name: 'Empatie', matchLevel: 9 },
    ],
    dayInTheLife: [
      '08:00 — Sesiune 1-la-1 cu un atlet înainte de competiție.',
      '11:00 — Workshop de team-building cu echipa de baschet.',
      '14:00 — Întâlnire cu antrenorul principal.',
      '16:00 — Documentezi progresul fiecărui sportiv.',
    ],
    averageSalaryRon: 7000,
    growthOutlook: 'high',
    relatedFields: ['Psihologie', 'Sport', 'Coaching'],
  },
];

// Rough mapping of each mock career to the RIASEC dimensions it satisfies.
// Used only for ordering when AI fallback kicks in.
const MOCK_CAREER_RIASEC: Record<string, RiasecDimension[]> = {
  'mock-car-1': ['A', 'I'], // Sound Designer
  'mock-car-2': ['I', 'S', 'A'], // UX Researcher
  'mock-car-3': ['I', 'R'], // Environmental researcher
  'mock-car-4': ['A', 'I'], // Game Narrative Designer
  'mock-car-5': ['S', 'I'], // Sport Psychologist
};

export function pickMockCareers(
  answers: OnboardingAnswers,
  riasec?: RiasecProfile | null,
): CareerCard[] {
  const ranked = MOCK_CAREERS.map((card) => {
    const overlap =
      card.relatedFields.filter((field) =>
        [...answers.passions, ...answers.values, ...answers.freeTime].some(
          (token) => field.toLowerCase().includes(token.toLowerCase()),
        ),
      ).length;

    let riasecScore = 0;
    if (riasec) {
      const dims = MOCK_CAREER_RIASEC[card.id] ?? [];
      for (const dim of dims) {
        riasecScore += riasec.scores[dim];
      }
      // Boost match score for the dominant RIASEC dimensions.
      if (dims.some((d) => riasec.dominantDimensions.includes(d))) {
        riasecScore += 50;
      }
    }
    return { card, score: overlap * 10 + riasecScore };
  });
  ranked.sort((a, b) => b.score - a.score);
  return ranked.map((r) => r.card);
}
