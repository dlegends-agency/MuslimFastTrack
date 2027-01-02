# MuslimFastTrack SEO Backlog

Ordered by expected app installs & organic capture per hour of work.

1. **[SHIPPED PR #3] Build-time SSR prerendering + `404.html` + `noindex` + `/llms.txt` + exact OG dimensions**
   - Query: site-wide indexability (`/`, `/autophagy-calculator`, `/blog/*`)
   - Change: Prerender all 14 routes into static HTML via Vite SSR (`scripts/prerender.mjs`, `src/entry-server.tsx`, `src/data/routeHead.ts`, `vercel.json` `cleanUrls: true`, `NotFoundPage.tsx`, `public/llms.txt`).
2. **[SHIPPED PR #3] Better Than Benson copy & SERP meta upgrade**
   - Query: `ramadan fasting tracker app`, `muslim fasting tracker`
   - Change: Upgraded `src/data/pageMeta.ts`, `index.html`, `Hero.tsx`, `WhyUs.tsx`, `DownloadCTA.tsx` to BTB voice with embedded commands & VAKOG.
3. **[SHIPPED PR #3] Free Ramadan Fasting & Autophagy Window Calculator + blog health disclaimer & cross-links**
   - Query: `ramadan fasting and autophagy calculator`, `when does autophagy start during ramadan`
   - Change: Built `/autophagy-calculator` (`src/pages/CalculatorPage.tsx`) with no-signup calculation, medical disclaimer, and cross-links from Header, Footer, DayTimeline, and BlogPostPage.
4. **[SHIPPED PR #3] Publish 2027 Ramadan & Sunnah Fasting Calendar (`/ramadan-2027-calendar`)**
   - Query: `ramadan 2027 dates and calendar`, `suhoor and iftar schedule 2027`, `ayyam al beed white days calendar 2027`
   - Change: Built interactive moon-sighting-shiftable 30-day Ramadan 1448 AH calendar, 2027 key dates (Eid al-Fitr, Arafah, Ashura), full 12-month White Days table, `FAQPage` schema, sitemap/llms.txt entries, and internal links from Header, Footer, CalculatorPage, BlogPage, and BlogPostPage.
5. **[HIGH] Refresh `hero-phones.png` & `download-devices.png` for 2027**
   - Query: conversion rate on `/`
   - Change: Current `hero-phones.png` displays 2026 Ramadan dates ("Feb 17, 2026 - March 19, 2026"). Replace with 2027 app screenshot and convert oversized 2MB PNGs in `public/images/` to optimized WebP/compressed assets.
6. **[MEDIUM] Verify or replace unverified testimonials in `Testimonials.tsx`**
   - Query: conversion trust on `/`
   - Change: Confirm Amina R. / Yusuf H. / Fatima K. / Omar S. against real App Store / Play Store reviews or replace with verified store quotes / factual product highlights.
7. **[MEDIUM] Comparison pages: `RamadanFastTrack vs Muslim Pro` and `Best Ad-Free Ramadan Tracker`**
   - Query: `best ad free ramadan app`, `ramadanfasttrack vs muslim pro`
   - Change: Fair, sourced comparison page highlighting RamadanFastTrack's autophagy timeline vs general prayer apps.
8. **[MEDIUM] Expand the 6 core blog guides from ~200 words to 600–900 words**
   - Query: `what to eat for suhoor to stay full`, `autophagy during ramadan`
   - Change: Add deeper Suhoor meal matrices, Suhoor-to-Maghrib timelines, and contextual internal links inside `src/data/blogPosts.ts`.
9. **[MEDIUM] Year-round Sunnah & Qada fasting guide (`/sunnah-fasting-tracker`)**
   - Query: `sunnah fasting monday thursday tracker`, `qada makeup fasts tracker app`
   - Change: Capture off-season Muslim fasting searches between Ramadans.
10. **[LOW] Untrack `dist/` from git and clean 836 `oxlint` warnings**
    - Query: repo hygiene
    - Change: Remove tracked `dist/` in a dedicated cleanup PR so Vercel builds cleanly without stale asset diffs.
