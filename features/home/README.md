# home

This feature owns the following pages and their composition. Each page has its own component folder.

- [HomePage](pages/HomePage/HomePage.tsx): `/`

Place page-specific child components in `pages/<PageName>/components/<ComponentName>/`. Place components shared within this feature in `components/<ComponentName>/` when needed. Cross-feature primitives remain in root `components/`. Colocate styles and tests with their component.

The current page body uses the original migration snapshot through `getPublicPage`. This folder is the hand-authored composition entry point; extraction does not overwrite it. Do not copy shared shell or renderer components into this feature.

## Public homepage slideshow

The five-slide carousel replaces only the first captured hero. The rest of the migrated homepage body remains unchanged. Edit slideshow copy, imagery, timing and destinations in `config/hero.ts`. See [streaming behavior](streaming.md) for the click-to-play YouTube playlist fallback.

Run `node tools/site-mirror/validation/hero.mjs` against a running site (`SITE_URL`). Set `HERO_SCREENSHOT_DIR` outside the checkout to avoid modifying reference screenshots. Staff editors and browser-storage publishing are not part of this main-branch feature.
