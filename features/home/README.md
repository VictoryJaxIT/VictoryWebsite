# home

This feature owns the following pages and their composition. Each page has its own component folder.

- [HomePage](pages/HomePage/HomePage.tsx): `/`

Place page-specific child components in `pages/<PageName>/components/<ComponentName>/`. Place components shared within this feature in `components/<ComponentName>/` when needed. Cross-feature primitives remain in root `components/`. Colocate styles and tests with their component.

The current page body uses the original migration snapshot through `getPublicPage`. This folder is the hand-authored composition entry point; extraction does not overwrite it. Do not copy shared shell or renderer components into this feature.

## Public homepage slideshow

The carousel replaces only the first captured hero. The rest of the migrated homepage body remains unchanged. Staff edit slideshow copy, photos, timing, order and visibility (and add event slides) in the staff dashboard at `/admin/homepage`; see [the admin feature](../admin/README.md). `config/hero.ts` holds the original five slides, used until the first publish from the dashboard. See [streaming behavior](streaming.md) for the click-to-play YouTube playlist fallback.

Run `node tools/site-mirror/validation/hero.mjs` against a running site (`SITE_URL`). Set `HERO_SCREENSHOT_DIR` outside the checkout to avoid modifying reference screenshots.
