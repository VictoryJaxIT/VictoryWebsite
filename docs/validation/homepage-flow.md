# Homepage validation

## Current homepage

The homepage renders the captured victorylutheran.org body with only the hero replaced by `HeroSlideshow`. See [features/home/README.md](../../features/home/README.md) for ownership and editing.

Rules that still hold:

- The hero height scales with desktop width; ultrawide screens use blurred side extensions around the main photo. All five slides are responsive without horizontal overflow, and the preschool framing keeps both teachers' heads visible.
- `HeroSlideshow.module.css` owns only the crossfade and reduced-motion behavior.
- The featured event comes from `features/home/config/hero.ts`; slideshow copy, imagery and timing come from `config/hero.ts` and `config/slideshow-defaults.json`.
- External giving and form links remain provider links; no test submissions are made. YouTube playback is stubbed in the hero test, and automatic live/latest selection remains deferred.
- The announcement banner is disabled in `config/announcement.ts`.

Validation for the current build:

- `npx tsc --noEmit`, `npx eslint .`, `npm run build`, `npm run check:organization` and `npm run check:content` pass.
- `npm run check:hero` covers the five-slide controls, reduced motion, rotation, swipe and lazy playlist lifecycle.
- `SITE_URL=http://127.0.0.1:3000 npm run check:pages` renders all 47 church pages at desktop and mobile sizes with no application errors, empty pages or horizontal overflow. In PowerShell set `$env:SITE_URL='http://127.0.0.1:3000'` first.
- Local spot checks confirmed the captured `reference-page` markup and the carousel both render on `/`, and that server HTML includes the welcome body copy.

Preschool screenshots and the route audit are in [docs/validation/preschool](../preschool/README.md).

## Historical: retired redesign pass

An earlier `Development` redesign replaced every church page with hand-authored Tailwind sections (`EditorialPage` / `EditorialNode` / `HomeSection` and friends). That work is preserved in git history (`e040d02` and its parents) and on the `redesign-archive` branch, and its components have been removed from the current tree.
