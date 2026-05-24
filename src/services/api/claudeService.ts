import {
  RIASEC_NAMES,
} from '@/constants';
import type { RiasecProfile } from '@/types';
import { apiFetch } from './client';

interface PersonalityDescriptionResponse {
  description: string;
}

interface ComparisonDescriptionResponse {
  description: string;
}

const PERSONALITY_FALLBACKS: Record<string, string> = {
  default:
    'Profilul tău RIASEC arată un om care gândește cu profunzime și acționează cu scop. Combinația dimensiunilor tale dominante creează un potențial aparte — unul care se manifestă cel mai puternic în medii care cer atât viziune, cât și execuție. Calea ta spre o carieră potrivită nu va arăta ca a nimănui altcuiva, iar asta nu e un obstacol — e tocmai avantajul tău.',
};

function buildLocalDescription(profile: RiasecProfile): string {
  const [d1, d2, d3] = profile.dominantDimensions;
  if (!d1) return PERSONALITY_FALLBACKS.default;

  const openings: Record<string, string> = {
    R: 'Ai o relație specială cu lumea tangibilă — te simți în elementul tău când transformi idei în ceva real, palpabil, funcțional.',
    I: 'Mintea ta nu se poate opri din întrebat — fiecare răspuns deschide trei noi mistere, și asta nu te obosește, te energizează.',
    A: 'Simți lumea mai intens decât mulți alții și ai darul de a transforma acea intensitate în ceva frumos, în ceva care rămâne.',
    S: 'Oamenii te simt imediat — căldura ta nu se pretinde, vine natural, și îi face pe ceilalți să se simtă văzuți și înțeleși.',
    E: 'Ai o energie care pune lucrurile în mișcare — în jurul tău, lucrurile se întâmplă, proiectele prind viață și oamenii se activează.',
    C: 'Mintea ta aduce ordine acolo unde e haos — ai instinctul de a construi sisteme care funcționează cu eleganță și precizie.',
  };

  const middles: Record<string, string> = {
    R: 'Latura ta practică îți permite să găsești soluții concrete acolo unde alții se pierd în teorie.',
    I: 'Curiozitatea ta analitică te face să mergi întotdeauna dincolo de suprafață, spre înțelegerea profundă a lucrurilor.',
    A: 'Creativitatea ta nu e un capriciu — e un mod de a vedea conexiuni pe care alții nici nu le bănuiesc.',
    S: 'Empatia ta autentică îți deschide uși în orice domeniu uman, de la educație la medicină, de la psihologie la leadership.',
    E: 'Capacitatea ta de a convinge și de a inspira este o forță rară, care se transformă în impact real atunci când ai o cauză în care crezi.',
    C: 'Rigoarea ta nu e rigiditate — e fiabilitate, calitate, consecvență, lucruri pe care orice echipă le prețuiește enorm.',
  };

  const name1 = RIASEC_NAMES[d1].toLowerCase();
  const name2 = d2 ? RIASEC_NAMES[d2].toLowerCase() : '';
  const name3 = d3 ? RIASEC_NAMES[d3].toLowerCase() : '';

  const opening = openings[d1] ?? PERSONALITY_FALLBACKS.default;
  const middle = d2 ? (middles[d2] ?? '') : '';
  const codeDesc =
    d2 && d3
      ? `Cu un profil ${profile.dominantCode}, ești pregătit să excelezi în cariere care cer ${name1}-ul, ${name2}-ul și ${name3}-ul în același timp — combinație rară și extrem de valoroasă.`
      : `Cu dimensiunea ${name1} ca forță dominantă, traseul tău va fi marcat de autenticitate și scop.`;

  return `${opening} ${middle} ${codeDesc} Calea ta nu va arăta ca a nimănui altcuiva, și tocmai asta o face extraordinară.`;
}

function buildComparisonFallback(
  prev: RiasecProfile,
  curr: RiasecProfile,
): string {
  if (prev.dominantCode === curr.dominantCode) {
    return `Profilul tău ${curr.dominantCode} s-a consolidat — scorurile tale confirmă o identitate vocațională stabilă și clară. Consistența asta e un semnal puternic: știi cine ești.`;
  }

  const newDims = curr.dominantDimensions.filter(
    (d) => !prev.dominantDimensions.includes(d),
  );
  const lostDims = prev.dominantDimensions.filter(
    (d) => !curr.dominantDimensions.includes(d),
  );

  if (newDims.length > 0) {
    const emerged = newDims.map((d) => RIASEC_NAMES[d]).join(' și ');
    return `Față de profilul anterior ${prev.dominantCode}, acum a apărut clar o dimensiune nouă: ${emerged}. Acest lucru sugerează o creștere sau o redescoperire a unor laturi ale personalității tale — poate experiențe recente ți-au deschis un nou mod de a te raporta la lume.`;
  }

  return `Trecerea de la ${prev.dominantCode} la ${curr.dominantCode} arată o evoluție subtilă dar semnificativă. Scorurile tale s-au redistribuit, reflectând poate un context nou sau o maturizare a preferințelor tale vocaționale.`;
}

export async function generateRiasecPersonalityDescription(
  profile: RiasecProfile,
): Promise<string> {
  const systemPrompt = `Ești un consilier vocațional expert și empatic. Descrie profilul RIASEC al acestui elev printr-un paragraf cald, specific, mentoral — ca și cum l-ai cunoaște personal. Nu face o listă de trăsături. Scrie 4-5 propoziții care sună ca un mentor care îl vede cu adevărat. Totul în română, ton cald și inspirațional.`;

  const userMessage = [
    `Profilul RIASEC:`,
    `- Cod dominant: ${profile.dominantCode}`,
    `- Scor R (Realistic): ${profile.scores.R}/100`,
    `- Scor I (Investigative): ${profile.scores.I}/100`,
    `- Scor A (Artistic): ${profile.scores.A}/100`,
    `- Scor S (Social): ${profile.scores.S}/100`,
    `- Scor E (Enterprising): ${profile.scores.E}/100`,
    `- Scor C (Conventional): ${profile.scores.C}/100`,
    ``,
    `Generează un singur paragraf de 4-5 propoziții în română, cald și personal, care descrie cine este această persoană bazat pe profilul ei RIASEC. Nu folosi liste. Tonul trebuie să fie al unui mentor care crede în acest elev.`,
  ].join('\n');

  try {
    const result = await apiFetch<PersonalityDescriptionResponse>(
      '/riasec-description',
      {
        method: 'POST',
        body: JSON.stringify({ profile, systemPrompt, userMessage }),
      },
      20000,
    );
    if (result?.description) return result.description;
    return buildLocalDescription(profile);
  } catch {
    return buildLocalDescription(profile);
  }
}

export async function generateRiasecComparisonDescription(
  prev: RiasecProfile,
  curr: RiasecProfile,
): Promise<string> {
  const systemPrompt = `Ești un consilier vocațional expert. Compară două profiluri RIASEC ale aceluiași elev (trecut vs. acum) și explică CE s-a schimbat și CE ÎNSEAMNĂ asta pentru el. 2-3 propoziții, ton cald și mentoral, în română.`;

  const userMessage = [
    `Profil ANTERIOR: ${prev.dominantCode} (R:${prev.scores.R} I:${prev.scores.I} A:${prev.scores.A} S:${prev.scores.S} E:${prev.scores.E} C:${prev.scores.C})`,
    `Profil ACTUAL: ${curr.dominantCode} (R:${curr.scores.R} I:${curr.scores.I} A:${curr.scores.A} S:${curr.scores.S} E:${curr.scores.E} C:${curr.scores.C})`,
    ``,
    `Generează 2-3 propoziții care explică ce s-a schimbat și ce înseamnă asta vocațional pentru elev.`,
  ].join('\n');

  try {
    const result = await apiFetch<ComparisonDescriptionResponse>(
      '/riasec-comparison',
      {
        method: 'POST',
        body: JSON.stringify({ prev, curr, systemPrompt, userMessage }),
      },
      20000,
    );
    if (result?.description) return result.description;
    return buildComparisonFallback(prev, curr);
  } catch {
    return buildComparisonFallback(prev, curr);
  }
}
