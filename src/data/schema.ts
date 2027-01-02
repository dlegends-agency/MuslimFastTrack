import { faqs } from './faqs'
import { blogPosts } from './blogPosts'
import { ramadanCalendarFaqs } from './ramadan2027'
import {
  APP_STORE_URL,
  CONTACT_EMAIL,
  FACEBOOK_URL,
  PLAY_STORE_URL,
  SITE_NAME,
  SITE_URL,
} from './site'
import { absoluteUrl } from './pageMeta'

export type JsonLd = Record<string, unknown>

function orgSchema(): JsonLd {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'Digital Legends',
    alternateName: SITE_NAME,
    url: SITE_URL,
    email: CONTACT_EMAIL,
    logo: `${SITE_URL}/logo.png`,
    sameAs: [FACEBOOK_URL],
  }
}

function softwareAppSchema(): JsonLd {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/#app`,
    name: SITE_NAME,
    applicationCategory: 'HealthApplication',
    operatingSystem: 'iOS, Android',
    url: SITE_URL,
    image: `${SITE_URL}/logo.png`,
    description:
      'Muslim Ramadan fasting tracker with autophagy insight — Suhoor, Iftar, prayer times, and educational cellular healing timelines.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    downloadUrl: [PLAY_STORE_URL, APP_STORE_URL],
    publisher: { '@id': `${SITE_URL}/#organization` },
  }
}

function webSiteSchema(): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  }
}

function faqPageSchema(): JsonLd {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/#faq`,
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }
}

function breadcrumb(items: { name: string; path: string }[]): JsonLd {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

function wrap(...graph: JsonLd[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}

export function homeSchema(): JsonLd {
  return wrap(orgSchema(), softwareAppSchema(), webSiteSchema(), faqPageSchema())
}

export function blogIndexSchema(): JsonLd {
  return wrap(
    {
      '@type': 'Blog',
      '@id': `${SITE_URL}/blog#blog`,
      name: 'Ramadan Fasting Blog',
      description:
        'Guides on Suhoor, Iftar, prayer times, and autophagy during Ramadan.',
      url: absoluteUrl('/blog'),
      publisher: { '@id': `${SITE_URL}/#organization` },
      blogPost: blogPosts.map((post) => ({
        '@type': 'BlogPosting',
        headline: post.title,
        url: absoluteUrl(`/blog/${post.slug}`),
        image: absoluteUrl(post.image),
        description: post.excerpt,
      })),
    },
    {
      '@type': 'ItemList',
      itemListElement: blogPosts.map((post, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: absoluteUrl(`/blog/${post.slug}`),
        name: post.title,
      })),
    },
    breadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
    ]),
  )
}

function toIsoDate(displayDate: string): string {
  const parsed = Date.parse(displayDate)
  if (Number.isNaN(parsed)) return new Date().toISOString().slice(0, 10)
  return new Date(parsed).toISOString().slice(0, 10)
}

export function blogPostSchema(post: {
  slug: string
  title: string
  excerpt: string
  date: string
  image: string
}): JsonLd {
  const url = absoluteUrl(`/blog/${post.slug}`)
  return wrap(
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: post.title,
      description: post.excerpt,
      image: absoluteUrl(post.image),
      datePublished: toIsoDate(post.date),
      dateModified: toIsoDate(post.date),
      mainEntityOfPage: url,
      author: {
        '@type': 'Organization',
        name: SITE_NAME,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Digital Legends',
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/logo.png`,
        },
      },
    },
    breadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog' },
      { name: post.title, path: `/blog/${post.slug}` },
    ]),
  )
}

export function contactSchema(): JsonLd {
  return wrap(
    {
      '@type': 'ContactPage',
      '@id': `${SITE_URL}/contact#webpage`,
      name: 'Contact Us',
      url: absoluteUrl('/contact'),
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
    },
    orgSchema(),
    breadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ]),
  )
}

export function toolPageSchema(opts: {
  path: string
  name: string
  description: string
}): JsonLd {
  return wrap(
    {
      '@type': 'WebApplication',
      '@id': `${absoluteUrl(opts.path)}#tool`,
      name: opts.name,
      description: opts.description,
      url: absoluteUrl(opts.path),
      applicationCategory: 'HealthApplication',
      operatingSystem: 'Web',
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      publisher: { '@id': `${SITE_URL}/#organization` },
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
    breadcrumb([
      { name: 'Home', path: '/' },
      { name: opts.name, path: opts.path },
    ]),
  )
}

export function webPageSchema(opts: {
  path: string
  name: string
  description: string
}): JsonLd {
  return wrap(
    {
      '@type': 'WebPage',
      '@id': `${absoluteUrl(opts.path)}#webpage`,
      name: opts.name,
      description: opts.description,
      url: absoluteUrl(opts.path),
      isPartOf: { '@id': `${SITE_URL}/#website` },
    },
    breadcrumb([
      { name: 'Home', path: '/' },
      { name: opts.name, path: opts.path },
    ]),
  )
}

export function ramadanCalendarSchema(): JsonLd {
  const path = '/ramadan-2027-calendar'
  const url = absoluteUrl(path)
  return wrap(
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      name: 'Ramadan 2027 Calendar & White Days',
      description:
        'Projected 30-day Ramadan 1448 AH calendar, Eid al-Fitr dates, and 2027 White Days (Ayyam al-Beed) Sunnah fasting schedule.',
      url,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
    {
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: ramadanCalendarFaqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    },
    breadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Ramadan 2027 Calendar', path },
    ]),
  )
}
