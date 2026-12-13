# The State Hotel — Website Concept

A proposed commercial website for **The State Hotel**, a four-star hotel at
1501 2nd Avenue, Seattle, WA 98101. The site was designed and built by
**Kerifem Digital Ventures** as an independent concept and proposal. It has
not been commissioned by the property, which continues to operate its own
official site at [statehotel.com](https://www.statehotel.com/).

> Every business fact in this project is taken from the property's public
> Google Maps listing (source link: <https://maps.app.goo.gl/fpUKNpp7KgpT8iVWA>),
> retrieved on 13 December 2026. Nothing has been invented — no founding
> narrative, staff, awards, room configurations, pricing or review claims.

---

## Verified business information

| Field | Value |
| --- | --- |
| Name | The State Hotel |
| Category | 4-star hotel |
| Address | 1501 2nd Ave, Seattle, WA 98101, United States |
| Telephone | (800) 827-3900 |
| Official site | https://www.statehotel.com/ |
| Check-in / check-out | 4:00 PM / 12:00 PM |
| Guest rating | 4.3 / 5 from 691 Google reviews |
| Listing photographs | 1,765 |
| Description | "Set along a bustling commercial street, this stylish hotel in a 1904 building with a colorful mural offers views of Elliott Bay" |
| Amenities | Free Wi-Fi · Breakfast · Paid parking · Accessible · Pool · Air-conditioned · Laundry service · Pet-friendly · Kid-friendly · Restaurant · Airport shuttle · Fitness center · Bar · Smoke-free |
| Dining venues named on the listing | Ben Paris (restaurant, Floor 1) · Little Ben's Rooftop Bar (New American restaurant) |

## What the site contains

- **Home** — cinematic hero, amenity ticker, the building/street/view facts,
  a stay preview, the two listed dining venues, an image gallery with a
  lightbox, and a visit panel.
- **About** — a factual introduction to the 1904 building, its address and
  the Elliott Bay view, plus a transparency note on sourcing.
- **Stay** — the complete amenity list grouped by purpose, arrival/departure
  times, house notes and a six-question FAQ answered strictly from the listing.
- **Dining** — the two venues named on the listing, with no invented menus or
  hours.
- **Visit** — address, telephone, check-in/out, coordinates and verified
  Google Maps links (directions and the live listing).
- **404** — a graceful fallback page.

Routing is client-side (`BrowserRouter`). A build-time copy of `index.html` is
emitted as `404.html` so deep links continue to resolve on static hosts.

## Stack

React 19 · TypeScript · Vite 6 · Tailwind CSS 4 · Motion (framer-motion
successor) · Lucide icons · React Router 7.

Fonts are self-hosted from Google Fonts' open-source packages
(`@fontsource-variable/fraunces`, `@fontsource-variable/manrope`) — no runtime
font requests and no third-party scripts.

## Getting started

Requirements: Node.js 20 or newer and npm 10+.

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # type-check + production build into dist/
npm run preview      # serve dist/ at http://localhost:4173
```

### Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Vite development server |
| `npm run build` | `tsc --noEmit` then `vite build` |
| `npm run typecheck` | TypeScript only |
| `npm run lint` | ESLint (flat config, zero warnings) |
| `npm test` | Vitest unit tests (jsdom) |
| `npm run e2e` | Puppeteer QA suite against a running preview |
| `npm run screenshots` | Capture full-page screenshots for review |

## Architecture

```
src/
  data/hotel.ts        verified facts — the single source of truth
  lib/seo.ts           per-route titles, descriptions, breadcrumbs
  components/seo/      document head + JSON-LD management
  components/layout/   header, footer, scroll helpers
  components/sections/ page sections
  components/ui/       primitives (buttons, marks, reveals)
  pages/               route-level screens
scripts/               QA, screenshots, brand asset export
```

Content lives in one typed module (`src/data/hotel.ts`). Components consume it
directly, so a correction to a fact is made in exactly one place.

## Content and ethics

- Facts are limited to the Google Maps listing. Where the listing is silent
  (front-desk hours, room types, rates, menus), the site is silent too and
  points visitors to the official site or the venue.
- Photography is **illustrative**. The generated images are atmospheric
  compositions created for this concept; they are not photographs of the
  property. The site states this in the gallery and footer, and links to the
  live Google Maps gallery instead.
- The site does not simulate bookings, payments, reservations or form
  submissions. "Reserve" and "Get directions" links open the hotel's official
  site and Google Maps respectively.

## Testing performed

| Check | Result |
| --- | --- |
| TypeScript (`tsc --noEmit`) | pass |
| ESLint (`--max-warnings 0`) | pass, 0 problems |
| Unit tests (Vitest, jsdom) | 14 tests across 6 files, pass |
| Production build | pass |
| Playwright-style browser QA (Chromium, Puppeteer) | 18 route/viewport combinations: no console errors, no failed requests, no horizontal overflow, no clipped text, fonts loaded, images loaded |
| Accessibility (axe-core 4, WCAG 2.0/2.1 A+AA + best practice) | 0 violations on home and four content pages, desktop and mobile |
| Contrast (computed, settled state) | all text nodes ≥ 4.5:1 (large text ≥ 3:1) |
| Responsive breakpoints | 1440 / 1024 / 390 px verified; single-column stacking below 900 px |
| Link targets | external links point to the official site and the listing's Google Maps place/directions URLs |

The browser QA scripts are included in `scripts/` (`qa.mjs`, `axe.mjs`,
`screenshots.mjs`). They require a Chromium binary; `scripts/browser.mjs`
launches the `@sparticuz/chromium` build and needs its bundled Amazon Linux
2023 libraries on `LD_LIBRARY_PATH` (the script sets this automatically when
`/tmp/al2023/lib` exists).

## Deployment

GitHub Pages is the preferred target and is configured through
`.github/workflows/deploy-pages.yml` (Actions build → `actions/upload-pages-artifact`
→ `actions/deploy-pages`). Netlify or Vercel can consume the same `dist/` folder
with no code changes; `base: "./"` keeps asset URLs portable across project
subpaths.

No domains are purchased and no accounts are created by this project.

## Known limitations

- No booking engine, availability feed or payment flow — by design (frontend-only).
- No embedded third-party map iframe; directions open Google Maps in a new tab.
- Room categories, rates and packages are intentionally not published; the
  listing does not provide them and they change by date.
- Front-desk opening hours are not published on the listing, so only check-in
  and check-out times are shown.
- Illustrative photography is not a substitute for the property's own gallery.
