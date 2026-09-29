# Homepage flow and Tailwind validation

## Wide-screen slideshow framing

The hero height now scales with desktop width, the preschool desktop zoom is removed, and ultrawide screens use blurred side extensions around the main photo. All five slides were captured at 1536px, 1920px and 2560px without horizontal overflow; the preschool framing keeps both teachers' heads visible. Slideshow interaction/mobile checks, lint and the production build passed after this change.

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

## Refinement pass

Mobile section padding, card padding and photo heights were reduced. Groups and Bible Studies now use locally captured Victory photos. The Get Involved card describes service and membership. Series/event artwork has a rounded, uncropped frame, and the shared footer separates contact information, navigation, directions and legal links.

Footer, PromotionSlideContent, SlideshowControls and WorshipOnlinePreview now use Tailwind in TSX; their four superseded CSS files were removed. The hero crossfade remains in CSS. Lint, build, formatting and organization checks passed (238 commented code files). Against a clean production preview, browser and hero checks passed, including all 47 public routes. Additional screenshots were inspected at desktop, 390px and 320px widths without horizontal overflow. The external map remains an embed with a direct directions fallback; external provider rendering is not guaranteed by these local checks.

## Homepage Tailwind conversion

Remaining hero layout, photo framing, typography and actions now use Tailwind in TSX. Header, StickyHeader, Navigation, MobileNavigation and ResponsiveImage were converted too; their five superseded CSS files/imports were removed. Only the coordinated slideshow crossfade remains in its CSS Module. Global fonts, tokens, resets and accessibility defaults remain CSS.

Lint, production build, organization (235 commented code files), desktop/mobile navigation and slideshow checks passed. The production ultrawide check confirmed a 960px hero, a centered 1920px sharp image, blurred side extensions and no horizontal overflow at 2560px. The scrolled header remains fixed, hides utility links and reduces the logo to 240px.
