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

Playwright against the production server at 1366x1000:

- `/preschool/reviews`: the third-party review iframe mounted (1 frame matching
  `victorypreschoolreviews.com/Share`), published review text was present, no
  application errors.
- `/preschool`: 8 images rendered, 0 broken, no horizontal overflow.
- The landing page resolves the new program, gallery, WELS and state-VPK links.

Screenshots in this folder:

- `landing.png` — full-page capture of `/preschool/`.
- `reviews.png` — `/preschool/reviews/` with the live review widget loaded.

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
