import { getBlogPost } from './blogPosts'
import { absoluteUrl, blogPageMeta, pageMeta } from './pageMeta'
import {
  blogIndexSchema,
  blogPostSchema,
  contactSchema,
  homeSchema,
  ramadanCalendarSchema,
  toolPageSchema,
  webPageSchema,
  type JsonLd,
} from './schema'
import { DEFAULT_OG_IMAGE } from './site'

export type RouteHead = {
  title: string
  description: string
  canonical: string
  ogType: 'website' | 'article'
  ogImage: string
  ogImageWidth: number
  ogImageHeight: number
  noindex: boolean
  jsonLd: JsonLd[]
}

export function getPrerenderPaths(): string[] {
  return [
    '/',
    '/autophagy-calculator',
    '/ramadan-2027-calendar',
    '/blog',
    ...Object.keys(blogPageMeta).map((slug) => `/blog/${slug}`),
    '/contact',
    '/privacy-policy',
    '/terms-and-conditions',
    '/report-audit',
    '/404',
  ]
}

export function getRouteHead(pathname: string): RouteHead {
  const clean = pathname === '/' ? '/' : pathname.replace(/\/$/, '') || '/'

  const makeHead = (opts: {
    title: string
    description: string
    path: string
    ogType?: 'website' | 'article'
    image?: string
    noindex?: boolean
    jsonLd?: JsonLd | JsonLd[]
  }): RouteHead => {
    const ogImage = opts.image ? absoluteUrl(opts.image) : DEFAULT_OG_IMAGE
    const isDefault = ogImage === DEFAULT_OG_IMAGE
    const payloads = opts.jsonLd
      ? Array.isArray(opts.jsonLd)
        ? opts.jsonLd
        : [opts.jsonLd]
      : []
    return {
      title: opts.title,
      description: opts.description,
      canonical: absoluteUrl(opts.path),
      ogType: opts.ogType ?? 'website',
      ogImage,
      ogImageWidth: isDefault ? 1024 : 1536,
      ogImageHeight: isDefault ? 826 : 1024,
      noindex: Boolean(opts.noindex),
      jsonLd: payloads,
    }
  }

  if (clean === '/') {
    return makeHead({
      ...pageMeta.home,
      jsonLd: homeSchema(),
    })
  }
  if (clean === '/autophagy-calculator') {
    return makeHead({
      ...pageMeta.calculator,
      jsonLd: toolPageSchema({
        path: pageMeta.calculator.path,
        name: 'Ramadan Fasting & Autophagy Calculator',
        description: pageMeta.calculator.description,
      }),
    })
  }
  if (clean === '/ramadan-2027-calendar') {
    return makeHead({
      ...pageMeta.ramadanCalendar,
      jsonLd: ramadanCalendarSchema(),
    })
  }
  if (clean === '/blog') {
    return makeHead({
      ...pageMeta.blog,
      jsonLd: blogIndexSchema(),
    })
  }
  if (clean.startsWith('/blog/')) {
    const slug = clean.slice('/blog/'.length)
    const post = getBlogPost(slug)
    const meta = blogPageMeta[slug]
    if (post && meta) {
      return makeHead({
        ...meta,
        ogType: 'article',
        image: post.image,
        jsonLd: blogPostSchema(post),
      })
    }
  }
  if (clean === '/contact') {
    return makeHead({
      ...pageMeta.contact,
      jsonLd: contactSchema(),
    })
  }
  if (clean === '/privacy-policy') {
    return makeHead({
      ...pageMeta.privacy,
      jsonLd: webPageSchema({
        path: pageMeta.privacy.path,
        name: 'Privacy Policy',
        description: pageMeta.privacy.description,
      }),
    })
  }
  if (clean === '/terms-and-conditions') {
    return makeHead({
      ...pageMeta.terms,
      jsonLd: webPageSchema({
        path: pageMeta.terms.path,
        name: 'Terms & Conditions',
        description: pageMeta.terms.description,
      }),
    })
  }
  if (clean === '/report-audit') {
    return makeHead({
      ...pageMeta.reportAudit,
    })
  }
  return makeHead({
    ...pageMeta.notFound,
  })
}
