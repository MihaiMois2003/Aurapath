import type { RiasecDimension } from '@/types';

export const RIASEC_DIMENSIONS: RiasecDimension[] = ['R', 'I', 'A', 'S', 'E', 'C'];

export const RIASEC_COLORS: Record<RiasecDimension, string> = {
  R: '#E57373',
  I: '#64B5F6',
  A: '#BA68C8',
  S: '#81C784',
  E: '#FFB74D',
  C: '#4DB6AC',
};

export const RIASEC_NAMES: Record<RiasecDimension, string> = {
  R: 'Realistic',
  I: 'Investigativ',
  A: 'Artistic',
  S: 'Social',
  E: 'Enterprising',
  C: 'Convențional',
};

export const RIASEC_EMOJI: Record<RiasecDimension, string> = {
  R: '🔧',
  I: '🔬',
  A: '🎨',
  S: '🤝',
  E: '🚀',
  C: '📊',
};

export const RIASEC_TAGLINES: Record<RiasecDimension, string> = {
  R: 'Practic. Tehnic. Cu mâinile pe lucruri.',
  I: 'Analitic. Curios. Caută adevărul.',
  A: 'Creativ. Expresiv. Construiește lumi.',
  S: 'Empatic. Conectat. Trăiește prin ceilalți.',
  E: 'Lider. Persuasiv. Pornește mișcări.',
  C: 'Organizat. Riguros. Iubește sistemele.',
};

export const RIASEC_DESCRIPTIONS: Record<RiasecDimension, string> = {
  R: 'Iți place să rezolvi probleme reale, cu instrumente și rezultate tangibile. Ești în largul tău cu unelte, echipamente și activități fizice. Înveți cel mai bine făcând.',
  I: 'Te aprinde mintea — întrebări, ipoteze, date. Vrei să înțelegi DE CE și CUM. Cercetarea, analiza și descoperirea sunt limba ta nativă.',
  A: 'Iți exprimi ideile prin creație. Iți place libertatea, originalitatea, expresia personală. Construiești lumi, povești sau experiențe care nu existau înainte.',
  S: 'Oamenii sunt motorul tău. Iți place să asculți, să predai, să sprijini, să conectezi. Energia ta vine din a face viața altora mai bună.',
  E: 'Iți place să conduci, să convingi, să pornești inițiative. Ești comfortable cu riscul și cu responsabilitatea. Vezi oportunități unde alții văd obstacole.',
  C: 'Iți place ordinea, structura, datele clare. Construiești sisteme care funcționează. Ești omul care transformă haosul în claritate.',
};

export interface RiasecQuestion {
  index: number;
  dimension: RiasecDimension;
  text: string;
}

export const RIASEC_QUESTIONS: RiasecQuestion[] = [
  // Realistic (R) — 0-3
  { index: 0, dimension: 'R', text: 'Să repari sau să construiești lucruri cu mâinile tale' },
  { index: 1, dimension: 'R', text: 'Să lucrezi cu unelte, mașini sau echipamente tehnice' },
  { index: 2, dimension: 'R', text: 'Să faci activități în aer liber (agricultură, construcții, explorare)' },
  { index: 3, dimension: 'R', text: 'Să instalezi sau să întreții sisteme tehnice (electrice, mecanice)' },
  // Investigative (I) — 4-7
  { index: 4, dimension: 'I', text: 'Să studiezi cum funcționează lucrurile din natură sau univers' },
  { index: 5, dimension: 'I', text: 'Să rezolvi probleme complexe folosind logică și analiză' },
  { index: 6, dimension: 'I', text: 'Să faci experimente sau să cercetezi subiecte care te fascinează' },
  { index: 7, dimension: 'I', text: 'Să analizezi date și să tragi concluzii din informații complexe' },
  // Artistic (A) — 8-11
  { index: 8, dimension: 'A', text: 'Să creezi artă, muzică, dans sau să scrii povești' },
  { index: 9, dimension: 'A', text: 'Să exprimi idei și emoții prin creații vizuale sau sonore' },
  { index: 10, dimension: 'A', text: 'Să lucrezi într-un mediu creativ fără reguli stricte' },
  { index: 11, dimension: 'A', text: 'Să imaginezi și să construiești lumi, personaje sau experiențe noi' },
  // Social (S) — 12-15
  { index: 12, dimension: 'S', text: 'Să ajuți oamenii care trec prin momente dificile' },
  { index: 13, dimension: 'S', text: 'Să predai, să explici sau să antrenezi pe cineva' },
  { index: 14, dimension: 'S', text: 'Să lucrezi în echipă pentru un scop comun important' },
  { index: 15, dimension: 'S', text: 'Să consiliezi sau să oferi suport emoțional altora' },
  // Enterprising (E) — 16-19
  { index: 16, dimension: 'E', text: 'Să conduci o echipă și să iei decizii importante' },
  { index: 17, dimension: 'E', text: 'Să convingi sau să negociezi cu oamenii pentru a atinge un obiectiv' },
  { index: 18, dimension: 'E', text: 'Să pornești și să conduci un proiect sau o afacere de la zero' },
  { index: 19, dimension: 'E', text: 'Să prezinți idei în public și să influențezi deciziile altora' },
  // Conventional (C) — 20-23
  { index: 20, dimension: 'C', text: 'Să organizezi informații, fișiere sau date în mod sistematic' },
  { index: 21, dimension: 'C', text: 'Să lucrezi cu cifre, bugete sau rapoarte financiare' },
  { index: 22, dimension: 'C', text: 'Să urmezi proceduri clare și să respecți reguli bine definite' },
  { index: 23, dimension: 'C', text: 'Să gestionezi documente, contracte sau evidențe administrative' },
];

export const RIASEC_LIKERT: Array<{ score: number; label: string; hint: string }> = [
  { score: 1, label: 'Deloc', hint: 'Nu mă atrage absolut deloc' },
  { score: 2, label: 'Puțin', hint: 'Aș face-o doar dacă ar trebui' },
  { score: 3, label: 'Moderat', hint: 'Mi-e indiferent' },
  { score: 4, label: 'Mult', hint: 'Îmi place ideea' },
  { score: 5, label: 'Foarte mult', hint: 'M-aș apuca chiar acum' },
];

export const RIASEC_TOTAL_QUESTIONS = RIASEC_QUESTIONS.length;
