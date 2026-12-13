# Handover — The State Hotel concept site

Prepared by Kerifem Digital Ventures. This is a design and build **proposal**;
it is not commissioned, approved or published by the property.

## Links

| Item | URL |
| --- | --- |
| Repository | <https://github.com/FEMZYKENTLTD/The-State-Hotel> |
| Session branch | `arena/5cbb5d16-the-state-hotel` (base `88e32ab` on `main`) |
| Live site | <https://the-state-hotel-proposal.vercel.app/> |
| Secondary alias | <https://the-state-hotel-proposal-kerifem.vercel.app/> |
| Latest production deployment | `dpl_4W5pr7FEXVYKkPgXWDimm9dzi3Ej` (Vercel, READY) |

## Verified business facts

Everything on the site comes from the property's public Google Maps listing,
retrieved 13 December 2026. Nothing else was added.

- **Name / category:** The State Hotel — 4-star hotel.
- **Address:** 1501 2nd Ave, Seattle, WA 98101 (plus code `JM56+P7`).
- **Telephone:** (800) 827-3900.
- **Official site:** <https://www.statehotel.com/>.
- **Rating:** 4.3 / 5 from 691 Google reviews.
- **Stay times:** check-in 4:00 PM, check-out 12:00 PM.
- **Listing description (verbatim):** "Set along a bustling commercial street,
  this stylish hotel in a 1904 building with a colorful mural offers views of
  Elliott Bay."
- **Amenities (14, as listed):** free Wi-Fi, breakfast, paid parking,
  accessible, pool, air-conditioned, laundry service, pet-friendly,
  kid-friendly, restaurant, airport shuttle, fitness centre, bar, smoke-free.
- **Venues:** Ben Paris (restaurant, Floor 1); Little Ben's Rooftop Bar
  (New American).
- **Coordinates:** 47.6093392, -122.33929.

Deliberately absent because the listing is silent on them: founding history,
room types and prices, staff, reviews beyond the two counts above, awards,
certifications, and performance claims. The listing's "View more amenities"
link means the badge list may be non-exhaustive; the site presents it as
listed, not complete. The Tripadvisor 4.6/5 (519 reviews) figure shown on the
listing is not presented as our own statistic, and the transient rate widget
seen on 13 December was not published.

## What the site contains

- **Home** — full-bleed hero (1904 building, Elliott Bay), value props,
  stay essentials, both venues, gallery, and a visit summary.
- **About** — the building, the street, the view, and the rating, each with
  the listing language it rests on.
- **Stay** — all 14 amenities grouped by purpose, plus check-in/out and
  answers to common questions (pets, parking, access, smoke-free, breakfast).
- **Dining** — the two named venues, with an explicit note that menus and
  opening times belong to the venues.
- **Visit** — address, phone, genuine Google Maps directions and listing
  links, coordinates, and a statement of what the listing does not publish.
- **404** — a designed not-found page inside the SPA.

Navigation is a sticky header with a scroll-progress bar, a mobile dialog with
focus trapping, Escape handling and scroll lock; a scroll-to-top control and a
keyboard-operable gallery lightbox complete the journey.

## Quality evidence

- `npm run lint` — clean, 0 problems (ESLint flat config, `--max-warnings 0`).
- `npm run typecheck` — clean (strict TypeScript, `noUncheckedIndexedAccess`).
- `npm test` — 7 files / 15 tests passing (Vitest + Testing Library + jsdom).
- `npm run build` — succeeds; `dist/` includes `404.html` for SPA deep links,
  relative asset URLs, self-hosted fonts, manifest, sitemap and robots.
- `node scripts/qa.mjs` — 18 runs (6 routes × 3 viewports), 0 fatal findings.
- `node scripts/axe.mjs` — 10 runs (5 routes × desktop/mobile), 0 violations
  for WCAG 2.1 A/AA and best practice; only incomplete rules remain.
- Live deployment verified route by route: `/`, `/about`, `/stay`, `/dining`,
  `/visit` all return rendered content, and `/about`, `/stay`, `/dining`,
  `/visit` resolve through the SPA rewrite rather than 404.

Automated checks run in Chromium (puppeteer-core). Two harness caveats are
recorded in the README: lazy-loaded images are judged after a scroll sweep
rather than at first paint, and `scroll-behavior: smooth` is neutralised
during scripted scrolling so reveal-state measurements are meaningful.

## Known limitations

1. **No booking, payment or data storage.** The contact and map links are real;
   the site has no form that stores or submits anything.
2. **Imagery is generated.** Eight local JPEGs are AI-generated in a
   photographic style, labelled "illustrative" wherever they appear; they are
   not photographs of the property. The property's own gallery lives on its
   Google Maps listing.
3. **Hero legibility** rests on a strengthened gradient scrim over a bright
   generated frame; measured contrast is comfortably above WCAG AA, but no
   visual review was possible in this environment.
4. **Host-specific metadata.** `index.html` canonical/`og:url`, `public/sitemap.xml`
   and `Sitemap:` directive in `robots.txt` point at the live Vercel
   origin; they must be updated if the site moves to a client-owned domain.
5. **GitHub Pages is not live.** The Pages workflow's deploy job was rejected
   by the repository integration's permissions in this environment; only the
   build job completed. The site is published on Vercel instead, and the
   identical `dist/` output can be re-targeted to Pages, Netlify or Vercel
   without code changes.
