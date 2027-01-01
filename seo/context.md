# MuslimFastTrack / RamadanFastTrack — SEO Context

- **Live domain:** https://muslimfast.com (hosted via Vercel / Cloudflare)
- **Repository:** `dlegends-agency/MuslimFastTrack` (default branch `main`)
- **Operator:** Digital Legends (`team@digitallegendsagency.com`, 2451 La Salle Ave, Niagara Falls, NY 14301-1417)
- **Product:** RamadanFastTrack (listed as **Muslim Fasting Tracker** `com.digitallegends.autophagyramadan` on Google Play; **Ramadan Fasting Tracker** `id6753986213` on Apple App Store). Combines Suhoor, Iftar, and 5 daily prayer countdowns with personalized educational autophagy/cellular cleanup timelines. (`src/data/site.ts`, `src/components/AppFeatures.tsx`)
- **Conversion:** Mobile app installs via Google Play & Apple App Store badges (`src/components/StoreBadges.tsx`), plus free tool engagement at `/autophagy-calculator`.
- **Pricing & Claims:** Free to download on iOS and Android (`src/data/faqs.ts`, `src/data/schema.ts`); optional in-app purchases/subscriptions via RevenueCat and optional ads via Google AdMob (`src/components/AppDataDisclosure.tsx`, `src/pages/TermsConditionsPage.tsx`). Autophagy timelines and prayer schedules are convenience/educational estimates — not medical advice or religious authority (`src/pages/TermsConditionsPage.tsx`, `src/components/DayTimeline.tsx`).
- **Legal & Consent:** Privacy policy (`/privacy-policy`) includes full SDK disclosure (`src/components/AppDataDisclosure.tsx`: Render backend, Google/Apple Sign-In, FCM, Gmail API, RevenueCat, Google Gemini 2.5 Flash, Meta CAPI/SDK, AdMob). GA4 (`G-4DXQDY2HNX`) and Meta Pixel (`3264822500359066`) are gated behind `dl_cookie_consent_v1` in `index.html` + `src/components/CookieBanner.tsx` (note: live site is currently behind `origin/main` and still loads trackers unconditionally until deployed).
- **Competitors:** Pillars (`https://thepillarsapp.com`), Tasleem (`https://tasleem.ai`), Muslim Pro (`https://www.muslimpro.com`), FastTrekker, SAUM: Fast Tracker.
- **Data Gaps:** No Google Search Console or site analytics access in the nightly environment.
