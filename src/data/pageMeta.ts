import { SITE_URL } from './site'

export type PageMetaEntry = {
  title: string
  description: string
  path: string
  ogImage?: string
  noindex?: boolean
}

export const pageMeta = {
  home: {
    title: 'RamadanFastTrack – Ramadan Fasting & Autophagy Tracker',
    description:
      'RamadanFastTrack – Muslim Ramadan fasting tracker with autophagy tracker. Suhoor, Iftar, prayer times, and personalized cellular healing timelines.',
    path: '/',
  },
  blog: {
    title: 'Ramadan Fasting Blog | RamadanFastTrack',
    description:
      'Guides on Suhoor, Iftar, prayer times, and autophagy during Ramadan — clear tips for Muslims using RamadanFastTrack.',
    path: '/blog',
  },
  contact: {
    title: 'Contact Us | RamadanFastTrack',
    description:
      'Questions about RamadanFastTrack? Reach the team on Facebook or email Digital Legends support.',
    path: '/contact',
  },
  privacy: {
    title: 'Privacy Policy | RamadanFastTrack',
    description:
      'Read how RamadanFastTrack and Digital Legends collect, use, and protect personal information.',
    path: '/privacy-policy',
  },
  terms: {
    title: 'Terms & Conditions | RamadanFastTrack',
    description:
      'Terms governing use of the RamadanFastTrack website and app operated by Digital Legends.',
    path: '/terms-and-conditions',
  },
  reportAudit: {
    title: 'SEO & Site Audit Report | RamadanFastTrack',
    description: 'Internal SEO and site audit report for Muslim Fast / RamadanFastTrack.',
    path: '/report-audit',
    noindex: true,
  },
} as const satisfies Record<string, PageMetaEntry>

export const blogPageMeta: Record<
  string,
  { title: string; description: string; path: string }
> = {
  'suhoor-that-sustains': {
    title: 'Suhoor That Sustains: Simple Fuel for a Long Fast',
    description:
      'What to prioritize before Fajr so energy, hydration, and focus last through the day — without overcomplicating your plate.',
    path: '/blog/suhoor-that-sustains',
  },
  'autophagy-explained': {
    title: 'Autophagy During Ramadan, Explained Simply',
    description:
      'How prolonged fasting may support cellular renewal, and why RamadanFastTrack treats timelines as educational estimates.',
    path: '/blog/autophagy-explained',
  },
  'prayer-times-accuracy': {
    title: 'Getting Prayer & Iftar Times Right | RamadanFastTrack',
    description:
      'Why location matters, how calculation methods differ, and when to follow your local mosque over any app clock.',
    path: '/blog/prayer-times-accuracy',
  },
  'hydration-between-maghrib-and-suhoor': {
    title: 'Hydration Between Maghrib and Suhoor',
    description:
      'How to rebuild fluids after Maghrib so thirst does not steal your focus the next day — without overdoing it at once.',
    path: '/blog/hydration-between-maghrib-and-suhoor',
  },
  'calm-ramadan-routine-with-kids': {
    title: 'A Calm Ramadan Routine With Kids',
    description:
      'Small household rhythms that protect Suhoor, prayer, and kindness — even when bedtime and energy levels are unpredictable.',
    path: '/blog/calm-ramadan-routine-with-kids',
  },
  'traveling-during-ramadan': {
    title: 'Traveling During Ramadan: Times, Intentions, and Tracking',
    description:
      'How to stay oriented when airports, time zones, and Maghrib skies keep changing — without losing the spirit of the fast.',
    path: '/blog/traveling-during-ramadan',
  },
}

export function absoluteUrl(path: string): string {
  if (path.startsWith('http')) return path
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${normalized === '/' ? '/' : normalized.replace(/\/$/, '') || '/'}`
}
