import type { PlanConfig, Lang } from '@/types'

// ═══ Plan Configurations ═══
export const PLANS: Record<string, PlanConfig> = {
  free: {
    name: 'Starter',
    maxItems: 5,
    maxLangs: 1,
    langs: ['hr'],
    aiGens: 3,
    printTemplates: 1,
    social: false,
    whatsapp: false,
    images: false,
    badges: false,
    delivery: false,
  },
  paid: {
    name: 'Sezonski',
    maxItems: 999,
    maxLangs: 4,
    langs: ['hr', 'en', 'de', 'it'],
    aiGens: 100,
    printTemplates: 4,
    social: true,
    whatsapp: true,
    images: true,
    badges: true,
    delivery: true,
  },
  annual: {
    name: 'Godišnji',
    maxItems: 999,
    maxLangs: 4,
    langs: ['hr', 'en', 'de', 'it'],
    aiGens: 9999,
    printTemplates: 4,
    social: true,
    whatsapp: true,
    images: true,
    badges: true,
    delivery: true,
  },
}

// ═══ Languages ═══
export const LANGS: [Lang, string, string, string][] = [
  ['hr', 'HR', '🇭🇷', 'Hrvatski'],
  ['en', 'EN', '🇬🇧', 'English'],
  ['de', 'DE', '🇩🇪', 'Deutsch'],
  ['it', 'IT', '🇮🇹', 'Italiano'],
]

// ═══ Category translations ═══
export const CATEGORY_TRANSLATIONS: Record<string, Record<string, string>> = {
  hr: { Predjela: 'Predjela', 'Glavna jela': 'Glavna jela', Deserti: 'Deserti', Pića: 'Pića', Salate: 'Salate', Prilozi: 'Prilozi' },
  en: { Predjela: 'Starters', 'Glavna jela': 'Main Courses', Deserti: 'Desserts', Pića: 'Drinks', Salate: 'Salads', Prilozi: 'Sides' },
  de: { Predjela: 'Vorspeisen', 'Glavna jela': 'Hauptgerichte', Deserti: 'Desserts', Pića: 'Getränke', Salate: 'Salate', Prilozi: 'Beilagen' },
  it: { Predjela: 'Antipasti', 'Glavna jela': 'Piatti Principali', Deserti: 'Dolci', Pića: 'Bevande', Salate: 'Insalate', Prilozi: 'Contorni' },
}

export const DEFAULT_CATEGORIES = ['Predjela', 'Glavna jela', 'Deserti', 'Pića', 'Salate', 'Prilozi']

// ═══ Design tokens ═══
export const C = {
  bg: '#FAF8F5',
  sf: '#FFFFFF',
  sa: '#F5F2ED',
  bd: '#E8E3DB',
  bl: '#F0EBE3',
  ink: '#1C1917',
  is: '#57534E',
  im: '#A8A29E',
  ok: '#16A34A',
  err: '#DC2626',
  warn: '#D97706',
  accent: '#C7956D',
  season: '#C2410C',
  daily: '#7C3AED',
} as const

export const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'admin@menugen.hr'
