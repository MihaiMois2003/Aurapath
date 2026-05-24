import type {
  CareerCard,
  OnboardingAnswers,
  RiasecProfile,
} from '@/types';
import { pickMockCareers } from '@/services/mock';
import { mapOnboardingToRiasecHints } from '@/utils';
import { apiFetch } from './client';

interface CareerSuggestionsResponse {
  cards: CareerCard[];
}

export interface CareerSuggestionsRequestProfile {
  name?: string | null;
  grade?: number | null;
  city?: string | null;
}

const SYSTEM_PROMPT = `Ești un consilier vocațional expert care folosește metodologia Holland RIASEC pentru a recomanda cariere potrivite. Analizează profilul complet al elevului și oferă recomandări personalizate, surprinzătoare și inspiraționale.

Regulile tale:
1. Bazează-te ÎNTÂI pe profilul RIASEC — acesta este validat științific.
2. Folosește răspunsurile de onboarding ca context suplimentar.
3. Recomandă 5 cariere DIVERSE — nu toate din același domeniu.
4. Include OBLIGATORIU cel puțin o carieră neașteptată pe care elevul probabil nu a considerat-o niciodată.
5. Explică DE CE fiecare carieră se potrivește cu profilul RIASEC specific al elevului.
6. Fii specific pentru România și Cluj — menționează facultăți reale, oportunități locale.
7. Folosește limbaj cald, motivant, ca un mentor care crede în elev.
8. Răspunde DOAR cu JSON valid, fără text în afara JSON-ului.`;

function buildUserMessage(
  answers: OnboardingAnswers,
  riasec: RiasecProfile,
): string {
  return [
    'Profilul RIASEC al elevului:',
    `- Scor Realistic (R): ${riasec.scores.R}/100`,
    `- Scor Investigative (I): ${riasec.scores.I}/100`,
    `- Scor Artistic (A): ${riasec.scores.A}/100`,
    `- Scor Social (S): ${riasec.scores.S}/100`,
    `- Scor Enterprising (E): ${riasec.scores.E}/100`,
    `- Scor Conventional (C): ${riasec.scores.C}/100`,
    `- Codul dominant: ${riasec.dominantCode}`,
    '',
    'Răspunsuri onboarding:',
    `- Timp liber: ${answers.freeTime.join(', ') || '—'}`,
    `- Materii preferate: ${answers.schoolSubjects.join(', ') || '—'}`,
    `- Pasiuni: ${answers.passions.join(', ') || '—'}`,
    `- Valori: ${answers.values.join(', ') || '—'}`,
    `- Stil de lucru: ${answers.workStyle.join(', ') || '—'}`,
    '',
    'Generează exact 5 recomandări de carieră în format JSON array. Fiecare obiect trebuie să respecte EXACT această structură:',
    '{',
    '  "id": "unique_string",',
    '  "title": "Numele carierei",',
    '  "tagline": "O frază scurtă și inspirațională",',
    '  "description": "2-3 paragrafe despre ce înseamnă această carieră și de ce se potrivește cu profilul acestui elev specific, menționând codul RIASEC",',
    '  "matchScore": 85,',
    '  "emoji": "🎨",',
    '  "gradient": ["#hex1", "#hex2"],',
    '  "skills": [{"name": "skill", "matchLevel": 8}],',
    '  "dayInTheLife": ["Dimineața...", "La prânz...", "Seara..."],',
    '  "averageSalaryRon": 5000,',
    '  "growthOutlook": "high",',
    '  "relatedFields": ["field1", "field2"],',
    '  "riasecDimensions": ["A", "I"],',
    '  "whyYou": "O propoziție scurtă care explică DE CE profilul RIASEC al acestui elev specific se potrivește cu această carieră."',
    '}',
  ].join('\n');
}

export async function generateCareerSuggestions(
  answers: OnboardingAnswers,
  riasecProfile: RiasecProfile,
  profile: CareerSuggestionsRequestProfile,
): Promise<{ cards: CareerCard[]; usedFallback: boolean }> {
  const hints = mapOnboardingToRiasecHints(answers);
  try {
    const result = await apiFetch<CareerSuggestionsResponse>(
      '/career-suggestions',
      {
        method: 'POST',
        body: JSON.stringify({
          answers,
          riasec: riasecProfile,
          riasecHints: hints,
          profile,
          systemPrompt: SYSTEM_PROMPT,
          userMessage: buildUserMessage(answers, riasecProfile),
        }),
      },
    );
    if (!result?.cards?.length) {
      throw new Error('Empty response');
    }
    return { cards: result.cards, usedFallback: false };
  } catch (err) {
    if (__DEV__) {
      console.warn('[api.generateCareerSuggestions] falling back to mock:', err);
    }
    return {
      cards: pickMockCareers(answers, riasecProfile),
      usedFallback: true,
    };
  }
}
