export type Language = 'en' | 'uk';

export interface Translation {
  en: string;
  uk: string;
}

export interface SlideData {
  id: string;
  label: Translation;
}

export const SLIDES: SlideData[] = [
  { id: 'briefing', label: { en: 'Briefing', uk: 'Брифінг' } },
  { id: 'perfect-storm', label: { en: 'Sec 01: Systemic Gaps', uk: 'Розділ 01: Аналіз розривів' } },
  { id: 'cost-of-inaction', label: { en: 'Sec 02: Cost of Inaction', uk: 'Розділ 02: Ціна бездіяльності' } },
  { id: 'solution', label: { en: 'Sec 03: Architecture', uk: 'Розділ 03: Архітектура' } },
  { id: 'theory-of-change', label: { en: 'Sec 04: Theory of Change', uk: 'Розділ 04: Теорія змін' } },
  { id: 'why-now', label: { en: 'Sec 05: Why Now', uk: 'Розділ 05: Чому зараз' } },
  { id: 'interest-matrix', label: { en: 'Sec 06: Matrix', uk: 'Розділ 06: Матриця' } },
  { id: 'integration', label: { en: 'Sec 07: Integration', uk: 'Розділ 07: Інтеграційне рішення' } },
  { id: 'consortium', label: { en: 'Sec 08: Consortium', uk: 'Розділ 08: Взаємодія' } }
];
