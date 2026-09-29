# Homepage flow and Tailwind validation

The homepage now follows: hero, consolidated welcome/worship times, worship/current series, Connect & Grow, featured event, young families, contact/resources, giving, footer. Each section owns a component folder under `features/home/pages/HomePage/components/`.

Tailwind utilities use the `tw:` prefix and shared theme tokens. Preflight is omitted, and the generated migration stylesheet remains unchanged. The approved hero crossfade and local photo selection are retained. No standalone quick-links strip or tour-booking action was added.

Validation passed:

- `npm run lint`
- `npm run build`, including TypeScript and static generation
- `npm run check:organization`: 47 routes, 242 commented code files
- `npm run check:browser`: section order, computed Tailwind spacing/color, loaded homepage images, desktop/mobile navigation, external utility links, 47 successful public routes and unknown-route 404
- `npm run check:hero`: five-slide controls, reduced motion, rotation, swipe and lazy playlist lifecycle
- `SITE_URL=http://127.0.0.1:3000 npm run check:pages`: all 47 pages rendered at desktop/mobile sizes with no application errors, empty pages or horizontal overflow

The last command uses POSIX environment syntax; in PowerShell set `$env:SITE_URL='http://127.0.0.1:3000'` before running `npm run check:pages`. Browser checks used the development preview; the production build was also successful. Updated homepage and representative inner-page screenshots are in `docs/migration/validation/`.

Editorial content is static: update the worship series in `WorshipSection`, and the shared featured event in `features/home/config/hero.ts`. External giving/forms remain provider links; no submissions were made. YouTube playback is stubbed in the hero test and automatic live/latest selection remains deferred.
