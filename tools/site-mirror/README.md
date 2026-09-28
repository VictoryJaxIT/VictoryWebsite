# Site mirror

Requires Node.js 24+ and `npm ci` in the repository root.

```sh
npm run mirror
npm run mirror -- --refresh-pages
npm run mirror -- --refresh
```

The first command resumes/reuses successful cached captures and retries failures. `--refresh` fetches a fresh public snapshot. `MIRROR_DELAY_MS` can increase the request delay (default 350ms; minimum 250ms). Requests are sequential with a 30-second timeout and an eight-hop redirect limit.

For a quick discovery audit, `--refresh-pages` reloads HTML, sitemaps, robots and CSS while reusing successful local binary assets. Newly discovered assets, missing local cache files and previous failures are fetched. It does not detect changed bytes at an unchanged cached image/document/audio URL; use `--refresh` for that full asset refresh.

Only `victorylutheran.org` and its www alias are eligible. Discovery uses the homepage, public robots/sitemaps, anchors, stylesheets, responsive images, data-background attributes and literal public file references. Admin/login/API endpoints, executable scripts, feeds/trackbacks and unknown query-driven navigation are excluded. External redirects and services are recorded, never mirrored. No credentials, sessions, authentication attempts or form submissions are used.

Outputs under ignored `mirror/`:

- `inventory.json`: page-level source metadata and discovered features.
- `manifest.json`: source URL → saved file, response type, final URL and status.
- `pages/`, `assets/`: raw reference HTML, CSS, images, documents, audio and fonts.
- `failures.json`, `integrations.json`, `run.json`: failures, external destinations and capture summary.
- `screenshots/`: optional production reference from `reference/capture.mjs` (requires installed Edge).

URL deduplication prevents repeated discovery; content hashes collapse byte-identical assets, including podcast download/player aliases. Only obsolete previously generated manifest files are removed during deduplication. Checkpoints preserve progress. The mirror is reference material, not an offline WordPress installation; HTML keeps original URLs.

Import a completed capture deliberately:

```sh
npm run migrate:extract
npm run migration:docs
npm run check:content
```

Extraction copies local application assets to `public/assets/victory`, builds typed React content JSON and compiles visual reference values into CSS. It does not execute or copy WordPress/Elementor runtime scripts into the app. Do not run extraction while the mirror is still writing a snapshot.

Validation helpers:

```sh
npm run dev
# In another terminal (Edge must be installed):
npm run check:browser
```

`SITE_URL` changes the browser check target (default http://127.0.0.1:3000). Browser checks only navigate and read; they never submit forms. External embed availability and private backend behavior require owner review.
