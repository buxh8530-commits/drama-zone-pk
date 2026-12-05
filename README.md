# DramaZone PK — Your Daily Dose of Entertainment

A static-first, bilingual (English / اردو with RTL layout support) Pakistani entertainment magazine built with React, TypeScript, Vite, and Tailwind CSS. Designed for fast hosting on **Cloudflare Pages** with structured local JSON content and policy-compliant Google AdSense preparation.

---

## Features & Editorial Scope

- **Bilingual English & اردو (Urdu RTL)**: Instant UI, navigation, and editorial content switching with `Noto Nastaliq Urdu` typography and automatic `dir="rtl"` alignment.
- **11 Core Sections**: Home, Pakistani Dramas, Pakistani Movies, Bollywood, Hollywood, Celebrity News, Reviews, Upcoming Releases, Trailers, About Us, and Contact Us.
- **Detail Templates**: Full cast/crew breakdowns, original episode summaries, editorial reviews, official YouTube trailer embeds/links, and verified public-record celebrity biographies.
- **Local Search & Filtering**: Client-side search across titles, cast names, genres, and article text with category and release-year filters.
- **SEO & Structured Data**: Per-route `<title>`, `<meta name="description">`, Open Graph / Twitter cards, dynamic canonical URLs, JSON-LD (`Article`, `TVSeries`, `Movie`, `Person`, `BreadcrumbList`), `public/robots.txt`, and `public/sitemap.xml`.
- **Legal & Copyright Compliance**: Zero pirated downloads or unauthorized streams; clearly labeled demonstration sample entries; official broadcaster links only.

---

## Local Setup & Build

```bash
npm install
npm run dev       # Starts local dev server on port 3000
npm run lint      # Runs TypeScript type checking (tsc --noEmit)
npm run build     # Builds production bundle into dist/
```

---

## Deploying to Cloudflare Pages (Free Tier)

1. Push this repository to GitHub or GitLab.
2. Open **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
3. Configure build settings:
   - **Framework preset**: `Vite`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
4. `public/_redirects` (`/* /index.html 200`) is automatically copied into `dist/` so all SPA routes resolve cleanly without 404 server errors.
5. Update `public/robots.txt`, `public/sitemap.xml`, and `index.html` canonical URLs with your final custom domain.

---

## Managing Content (`/src/content/`)

All content is stored in easy-to-edit JSON files inside `src/content/`:

| File | Purpose |
| :--- | :--- |
| `src/content/schemas.ts` | TypeScript interfaces documenting every required field |
| `src/content/dramas.json` | Pakistani drama guides, cast lists, and episode summaries |
| `src/content/movies.json` | Pakistani, Bollywood, and Hollywood film reviews & official links |
| `src/content/articles.json` | Long-form editorial essays, reviews, and reporting |
| `src/content/celebrities.json` | Verified public-record actor biographies & known works |
| `src/content/categories.json` | Section labels and descriptions in English & Urdu |

### Adding, Editing, or Removing Content

1. Visit `/editorial-studio` in the running site to draft and export valid bilingual JSON entries (no server login required).
2. Add, edit, or delete objects in the corresponding `.json` file inside `src/content/`.
3. Run `npm run lint && npm run build` to verify everything compiles cleanly.
4. Commit and push to GitHub—Cloudflare Pages automatically rebuilds and publishes the static site.

---

## Google AdSense Setup Guide

Five responsive placements are wired in `src/components/AdSlot.tsx`:
1. `belowHero` — Below Homepage Hero
2. `betweenSections` — Between Editorial Sections
3. `desktopSidebar` — Desktop Reading Sidebar
4. `betweenCards` — Between Archive Cards
5. `belowArticle` — Below Article & Detail Content

By default, **all ad slots are disabled** (`enabled: false`) in `src/config/adsense.ts`. No fake ads or simulated clicks exist.

To activate after receiving AdSense approval:
1. Add your Google AdSense script tag in `index.html` with your `ca-pub-XXXXXXXXXXXXXXXX` Publisher ID.
2. Open `src/config/adsense.ts`, set `enabled: true`, enter your `publisherId`, and fill in each real `slotId`.
3. Rebuild and deploy.

*Note: Having responsive placements ready does not guarantee Google AdSense approval or revenue. Follow Google Publisher Policies and publish original, high-value editorial content before applying.*

---

## Editorial Strategy for Original Content

1. **Replace Demonstration Entries Before Applying**: Replace the 12 clearly labeled demonstration entries (`isDemo: true`) with 25–30 original reviews, drama recaps, and film essays before submitting your site for AdSense review.
2. **Write Original Prose**: Summarize episodes in your own critical voice—never copy broadcaster press releases, full scripts, or Wikipedia biographies.
3. **Verify Official Sources**: Link only to verified broadcaster YouTube channels, cinema chains, and licensed streaming platforms.
4. **Maintain Bilingual Quality**: Keep both English and Urdu versions complete, accurate, and natural to read.
