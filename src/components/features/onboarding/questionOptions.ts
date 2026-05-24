import type { ChipOption } from './ActivityGrid';

export const FREE_TIME_OPTIONS: ChipOption[] = [
  { id: 'gaming', label: 'Gaming', emoji: '🎮' },
  { id: 'music', label: 'Muzică', emoji: '🎵' },
  { id: 'sport', label: 'Sport', emoji: '⚽' },
  { id: 'design', label: 'Desen/Design', emoji: '🎨' },
  { id: 'cooking', label: 'Gătit', emoji: '🍳' },
  { id: 'reading', label: 'Citit', emoji: '📖' },
  { id: 'coding', label: 'Programare', emoji: '💻' },
  { id: 'volunteer', label: 'Voluntariat', emoji: '🤲' },
  { id: 'film', label: 'Film/Seriale', emoji: '🎬' },
  { id: 'photo', label: 'Fotografie', emoji: '📷' },
  { id: 'dance', label: 'Dans', emoji: '💃' },
  { id: 'theatre', label: 'Teatru', emoji: '🎭' },
];

export const SUBJECT_OPTIONS: ChipOption[] = [
  { id: 'math', label: 'Matematică', emoji: '➗' },
  { id: 'physics', label: 'Fizică', emoji: '⚛️' },
  { id: 'chemistry', label: 'Chimie', emoji: '🧪' },
  { id: 'biology', label: 'Biologie', emoji: '🧬' },
  { id: 'cs', label: 'Informatică', emoji: '💻' },
  { id: 'history', label: 'Istorie', emoji: '📜' },
  { id: 'geography', label: 'Geografie', emoji: '🌍' },
  { id: 'literature', label: 'Literatură', emoji: '📚' },
  { id: 'foreign', label: 'Limbi străine', emoji: '🗣️' },
  { id: 'pe', label: 'Educație fizică', emoji: '🏃' },
  { id: 'music', label: 'Muzică', emoji: '🎼' },
  { id: 'arts', label: 'Arte vizuale', emoji: '🖌️' },
];

export const PASSION_OPTIONS: ChipOption[] = [
  { id: 'help', label: 'Să ajut oamenii', emoji: '🤝' },
  { id: 'solve', label: 'Să rezolv probleme', emoji: '🧩' },
  { id: 'create', label: 'Să creez lucruri', emoji: '✨' },
  { id: 'lead', label: 'Să conduc echipe', emoji: '🚀' },
  { id: 'nature', label: 'Să explorez natura', emoji: '🌿' },
  { id: 'understand', label: 'Să înțeleg cum funcționează lucrurile', emoji: '🔬' },
  { id: 'perform', label: 'Să performez în fața publicului', emoji: '🎤' },
  { id: 'analyze', label: 'Să analizez date', emoji: '📊' },
  { id: 'build', label: 'Să construiesc/reparez', emoji: '🔧' },
  { id: 'teach', label: 'Să predau/explic', emoji: '🎓' },
];

export const VALUES_OPTIONS: ChipOption[] = [
  { id: 'freedom', label: 'Libertate', emoji: '🕊️' },
  { id: 'stability', label: 'Stabilitate', emoji: '🏛️' },
  { id: 'impact', label: 'Impact social', emoji: '🌍' },
  { id: 'creativity', label: 'Creativitate', emoji: '🎨' },
  { id: 'money', label: 'Bani', emoji: '💎' },
  { id: 'recognition', label: 'Recunoaștere', emoji: '🏆' },
  { id: 'adventure', label: 'Aventură', emoji: '🧗' },
  { id: 'family', label: 'Familie', emoji: '👨‍👩‍👧' },
  { id: 'innovation', label: 'Inovație', emoji: '💡' },
  { id: 'nature', label: 'Natură', emoji: '🌲' },
];

export interface WorkStyleOption {
  id: 'analytical' | 'creative' | 'social' | 'hands-on' | 'independent' | 'leadership';
  emoji: string;
  title: string;
  description: string;
}

export const WORK_STYLE_OPTIONS: WorkStyleOption[] = [
  {
    id: 'analytical',
    emoji: '🔬',
    title: 'Analitic',
    description: 'Îmi place să analizez și să rezolv probleme complexe.',
  },
  {
    id: 'creative',
    emoji: '🎨',
    title: 'Creativ',
    description: 'Îmi place să creez și să inovez.',
  },
  {
    id: 'social',
    emoji: '🤝',
    title: 'Social',
    description: 'Îmi place să lucrez cu și pentru oameni.',
  },
  {
    id: 'hands-on',
    emoji: '🔧',
    title: 'Practic',
    description: 'Îmi place să construiesc și să repar lucruri fizice.',
  },
  {
    id: 'independent',
    emoji: '🎯',
    title: 'Independent',
    description: 'Prefer să lucrez singur la proiecte proprii.',
  },
  {
    id: 'leadership',
    emoji: '👑',
    title: 'Lider',
    description: 'Îmi place să coordonez și să motivez echipe.',
  },
];
