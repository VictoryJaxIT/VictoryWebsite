# Staff slideshow pilot

## Local checkout

Use `C:\Users\somdr\OneDrive\Documents\git\VictoryWebsite`, branch `Development`, origin `https://github.com/VictoryJaxIT/VictoryWebsite.git`. The pilot was applied selectively from `victory-slideshow-pilot.patch` onto `b69dba3`. WordPress transport, webhook, preview authentication, PHP plugin and public homepage API changes were excluded. No WordPress credentials or backend are required.

Run `npm ci`, then `npm run dev -- --port 3002`. Open http://localhost:3002/edit-website (use the actual terminal port). Local development enables the editor without environment variables.

## Staff workflow

Choose Featured event (or another slide), edit the heading, choose a JPEG/PNG/WebP under 750 KB and enter its photo description. Click Preview, then Publish test slideshow. View published shows the saved test copy; Restore previous version swaps back to the previous saved snapshot. Order, visibility and timing are under More slide settings. Photo crop uses fixed presets. At least one slide must remain visible.

Draft edits stay in memory until publication. Published and previous snapshots are stored only in this browser and origin under `victory-slideshow-pilot-v1`. Reload discards unsubmitted edits. Different browsers, ports and devices do not share copies. Clearing browser storage removes test publications. Storage limits can prevent saving multiple photos; the editor reports failure without replacing the previous saved version. This is not a shared CMS or backup system.

The public homepage never reads this storage. It continues using checked-in slideshow defaults. The editor reuses the existing carousel, including worship video behavior. Missing/invalid snapshots fall back to defaults.

## Private Netlify development site: future authorized configuration

Project: `victorywebsite-development`, URL https://victorywebsite-development.netlify.app/, production branch `Development`.

In that project ONLY, add:

```text
VICTORY_SLIDESHOW_PILOT_ENABLED=true
```

Use the **Production** deploy context because this separate project's Development branch is its production deployment. Include **Builds and Functions** scopes (or all scopes). Do not use a `NEXT_PUBLIC_` prefix. Do not set it only for deploy previews. Do not add it to the church production project or a team-wide shared environment. Redeploy after setting it when deployment is authorized.

The server evaluates this flag per request. In production, absent/false values return 404. The flag is an availability switch, not login or authorization: keep the separate Netlify site access-protected. No Google sign-in or shared storage is implemented. No Netlify settings were changed during local implementation.

Netlify references: [environment variable scopes](https://docs.netlify.com/build/environment-variables/overview/) and [Functions environment variables](https://docs.netlify.com/build/functions/environment-variables/). Variables in netlify.toml alone are not available to Functions, so use the project environment settings.

## Code ownership

- `app/(staff)/edit-website/page.tsx`: server-side availability gate.
- `features/home/components/SlideshowEditor/`: staff workflow and browser persistence.
- `features/home/config/slideshow-defaults.json`: initial copy and slide settings.
- `features/home/config/hero.ts`: original imagery and fixed worship/event integrations.
- `lib/slideshow/schema.ts`, `types/slideshow.ts`: runtime validation and types.
- `features/home/pages/HomePage/components/HeroSlideshow/`: shared carousel rendering.
- `tools/staff/check-editor.mjs`: desktop/mobile photo, draft, publication, reload, restore, public-homepage isolation and corrupt-storage regression checks.

## Verification

Run `npm run lint`, `npx tsc --noEmit`, `npm run build`. For browser checks, set SITE_URL to the running local server and BROWSER_EXECUTABLE to a Chromium executable if Playwright browsers are not installed, then run `node tools/staff/check-editor.mjs`. Run `npm run check:hero` with HERO_SCREENSHOT_DIR outside the repository for homepage regression screenshots.

Production gate check: build with the flag unset; start one server with it unset (editor must return 404), then start the same build with the flag set to true (editor must return 200). The flagged build must also pass the editor workflow test. This checks production Node behavior locally, not the Netlify adapter or deployed site's access protection.
