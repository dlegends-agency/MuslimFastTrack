# SEO Changelog

- **2026-12-31 (Setup, branch `seo/autopilot`):**
  - Initialized `seo/` state (`context.md`, `keyword-map.csv`, `backlog.md`, `ai-prompts.md`, `competitors/thepillarsapp.txt`, `competitors/tasleem.txt`, `reports/2026-12-31.md`).
  - Shipped Fix 1: Build-time Vite SSR prerendering across 14 routes (`/` + `/autophagy-calculator` + `/blog` + 6 `/blog/*` + `/contact` + `/privacy-policy` + `/terms-and-conditions` + `/report-audit` + `/404`), `vercel.json` (`cleanUrls: true`), `NotFoundPage.tsx`, `public/llms.txt`, geo-neutral App Store URL (`site.ts`), SSR-safe `ThemeContext.tsx`, and accurate OG image dimensions (`PageMeta.tsx`).
  - Shipped Fix 2: Better Than Benson persuasion copy upgrade on `pageMeta.ts`, `index.html`, `Hero.tsx`, `WhyUs.tsx`, and `DownloadCTA.tsx`.
  - Shipped Fix 3: Free Ramadan Fasting & Autophagy Window Calculator (`/autophagy-calculator`), `toolPageSchema`, Header/Footer/DayTimeline/BlogPostPage internal links, and explicit `"not medical advice"` disclaimer on `/autophagy-calculator` and `/blog/*`.
