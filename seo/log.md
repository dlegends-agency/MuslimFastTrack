# SEO Changelog

- **2026-12-31 (Setup, branch `seo/autopilot`):**
  - Initialized `seo/` state (`context.md`, `keyword-map.csv`, `backlog.md`, `ai-prompts.md`, `competitors/thepillarsapp.txt`, `competitors/tasleem.txt`, `reports/2026-12-31.md`).
  - Shipped Fix 1: Build-time Vite SSR prerendering across 14 routes (`/` + `/autophagy-calculator` + `/blog` + 6 `/blog/*` + `/contact` + `/privacy-policy` + `/terms-and-conditions` + `/report-audit` + `/404`), `vercel.json` (`cleanUrls: true`), `NotFoundPage.tsx`, `public/llms.txt`, geo-neutral App Store URL (`site.ts`), SSR-safe `ThemeContext.tsx`, and accurate OG image dimensions (`PageMeta.tsx`).
  - Shipped Fix 2: Better Than Benson persuasion copy upgrade on `pageMeta.ts`, `index.html`, `Hero.tsx`, `WhyUs.tsx`, and `DownloadCTA.tsx`.
  - Shipped Fix 3: Free Ramadan Fasting & Autophagy Window Calculator (`/autophagy-calculator`), `toolPageSchema`, Header/Footer/DayTimeline/BlogPostPage internal links, and explicit `"not medical advice"` disclaimer on `/autophagy-calculator` and `/blog/*`.
- **2027-01-01 (Daily, branch `seo/autopilot`, PR #3):**
  - Shipped `/ramadan-2027-calendar` (`src/pages/RamadanCalendarPage.tsx`, `src/pages/RamadanCalendarPage.css`, `src/data/ramadan2027.ts`, `ramadanCalendarSchema` with `WebPage` + `FAQPage` + `BreadcrumbList`), interactive mosque moon-sighting date shift (`Feb 7 / Feb 8 / Feb 9`), full 12-month 2027 White Days (*Ayyam al-Beed*) schedule, `public/sitemap.xml` + `public/llms.txt` updates, internal links from `Header.tsx`, `Footer.tsx`, `CalculatorPage.tsx`, `BlogPage.tsx`, and `BlogPostPage.tsx`, plus `seo/social/ramadan-2027-calendar.md` and `seo/reports/2027-01-01.md`.
