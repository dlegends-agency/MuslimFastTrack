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
    title: 'RamadanFastTrack – Muslim Fasting & Autophagy Tracker',
    description:
      'Waking past Fajr or crashing at 3pm? Picture a calmer Ramadan — track Suhoor, Iftar, and autophagy hours, and start your next fast prepared.',
    path: '/',
  },
  calculator: {
    title: 'Ramadan Fasting & Autophagy Calculator | RamadanFastTrack',
    description:
      'Wondering when cellular cleanup begins between Fajr and Maghrib? Enter Suhoor and Iftar times to preview your fasting stages and plan your fast.',
    path: '/autophagy-calculator',
  },
  ramadanCalendar: {
    title: 'Ramadan 2027 Calendar & White Days | RamadanFastTrack',
    description:
      'Ramadan 2027 starts around Feb 8 (1448 AH). Check the 30-day Ramadan, Eid, and White Days calendar, shift dates for your mosque, and prepare your fast calmly.',
    path: '/ramadan-2027-calendar',
  },
  blog: {
    title: 'Ramadan Fasting & Autophagy Blog | RamadanFastTrack',
    description:
      'Tired of midday thirst and rushed Suhoor mornings? Read clear guides on Fajr meals, Maghrib hydration, and autophagy, and steady your Ramadan.',
    path: '/blog',
  },
  contact: {
    title: 'Contact Us | RamadanFastTrack',
    description:
      'Questions about RamadanFastTrack? Reach our support team on Facebook or email Digital Legends directly for help with your account.',
    path: '/contact',
  },
  privacy: {
    title: 'Privacy Policy | RamadanFastTrack',
    description:
      'Read how RamadanFastTrack and Digital Legends collect, use, and protect personal information across the website and mobile apps.',
    path: '/privacy-policy',
  },
  terms: {
    title: 'Terms & Conditions | RamadanFastTrack',
    description:
      'Terms governing use of the RamadanFastTrack website and mobile app operated by Digital Legends.',
    path: '/terms-and-conditions',
  },
  reportAudit: {
    title: 'SEO & Site Audit Report | RamadanFastTrack',
    description: 'Internal SEO and site audit report for Muslim Fast / RamadanFastTrack.',
    path: '/report-audit',
    noindex: true,
  },
  notFound: {
    title: 'Page Not Found | RamadanFastTrack',
    description:
      'That page could not be found on RamadanFastTrack. Explore our fasting tracker, autophagy calculator, or Ramadan guides.',
    path: '/404',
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
      'Drained by noon after a rushed pre-dawn meal? Build a steady Suhoor before Fajr so energy, hydration, and focus last until Maghrib.',
    path: '/blog/suhoor-that-sustains',
  },
  'autophagy-explained': {
    title: 'Autophagy During Ramadan, Explained Simply',
    description:
      'Curious when cellular cleanup begins during a Ramadan fast? See how fasting stages work and explore your estimated autophagy window.',
    path: '/blog/autophagy-explained',
  },
  'prayer-times-accuracy': {
    title: 'Getting Prayer & Iftar Times Right | RamadanFastTrack',
    description:
      'Why Suhoor and Maghrib shift by city, how calculation methods differ, and when to follow your local mosque over any app clock.',
    path: '/blog/prayer-times-accuracy',
  },
  'hydration-between-maghrib-and-suhoor': {
    title: 'Hydration Between Maghrib and Suhoor',
    description:
      'Thirst stealing your focus before Dhuhr? Pace fluids between Iftar and Fajr so your body recovers calmly without evening bloating.',
    path: '/blog/hydration-between-maghrib-and-suhoor',
  },
  'calm-ramadan-routine-with-kids': {
    title: 'A Calm Ramadan Routine With Kids',
    description:
      'Exhausted trying to balance Suhoor, Taraweeh, and bedtime? Keep simple household rhythms so your family feels grounded all month.',
    path: '/blog/calm-ramadan-routine-with-kids',
  },
  'traveling-during-ramadan': {
    title: 'Traveling During Ramadan: Times, Intentions, and Tracking',
    description:
      'Crossing time zones mid-Ramadan? Keep Suhoor, Maghrib, and fasting windows clear wherever you land without losing your rhythm.',
    path: '/blog/traveling-during-ramadan',
  },
}

export function absoluteUrl(path: string): string {
  if (path.startsWith('http')) return path
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${normalized === '/' ? '/' : normalized.replace(/\/$/, '') || '/'}`
}
