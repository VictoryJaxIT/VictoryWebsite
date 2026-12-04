# Preschool mirror validation

Second pass over <https://www.victorypreschool.org/>, validated December 3, 2026
against a local production build (`next build` + `next start`).

## Automated checks

- `npx tsc --noEmit`: passed.
- `npm run lint`: passed.
- `npm run build`: passed, including static generation. The section renders as
  13 static routes.
- `npm run check:organization`: passed, 47 pages and 61 routes. That check only
  audits snapshot-derived routes, so the hand-authored preschool section is
  covered by the route checks below instead.
- Every preschool route returned HTTP 200 from a local production server:
  `/preschool`, `3s`, `vpk`, `curriculum`, `tuition`, `team`, `tour`,
  `calendar`, `family-resources`, `handbook`, `newsletter`, `reviews`,
  `contact`.
- Every referenced image and PDF returned HTTP 200 from `public/assets/preschool/`.
- The section subnav renders all 12 child links plus the overview link.

## Browser checks

Playwright against the production server at 1440x1000 and 390x844:

- All 13 preschool routes returned HTTP 200 with the church header, section
  subnav (13 links), page banner and footer.
- No horizontal overflow at either viewport on any route.
- No broken images on any route; every photo and PDF is served from
  `public/assets/preschool/`.
- `/preschool/reviews`: the third-party review iframe mounted (1 frame matching
  `victorypreschoolreviews.com/Share`), published review text was present, no
  application errors.
- Buttons render the church `.button` style (`#0366a5`, 30px radius,
  Montserrat), headings use Petrona, and page content is constrained to the
  1140px church width.

Screenshots in this folder:

- `landing.png` — full-page capture of `/preschool/` from the first pass.
- `home-top.png` — `/preschool/` banner and welcome section after the church
  design conversion.
- `home-mobile.png` — `/preschool/` at 390px wide.
- `3s-top.png`, `team-top.png` — program and staff pages in the church style.
- `curriculum-top.png`, `curriculum-mid.png` — the reference composition.
- `reviews.png`, `reviews-recent.png` — the live review widget and the quoted
  reviews below it.

## Design

The section was rebuilt in the same visual language as the church site rather
than a separate template. Shared pieces live in
[`features/preschool/components`](../../../features/preschool/components/README.md)
and the single style layer is `styles/preschool.css`: church palette, Petrona
headings, Raleway body, 1140px page width, the same banner treatment as
`.page-header`, and the same `.button` as church pages. No Tailwind utilities are
used in the preschool feature.

## Content decisions worth knowing

- `/preschool/reviews/` mirrors the live `victorypreschoolreviews.com` widget
  rather than scraping quotes. A dated text copy is in
  [reviews-snapshot.md](../../preschool/reviews-snapshot.md) so the section still
  has review content if the provider is retired.
- The director address is `director@victorypreschool.org`, the only address used
  by the old site's `mailto:` links; the church address is kept as `churchEmail`.
- Placeholder and duplicate source pages are intentionally not routes. The full
  disposition table and the cutover redirect map are in
  [source-content.md](../../preschool/source-content.md).
