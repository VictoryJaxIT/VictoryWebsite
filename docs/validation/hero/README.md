# Homepage slideshow validation

Validated September 28, 2026 against a local production build.

- `npm run lint`: passed.
- `npm run build`: passed, including TypeScript and static route generation.
- `npm run check:organization`: passed; 47 routes and 217 commented code files.
- `npm run check:hero`: passed desktop/mobile controls, worship times, keyboard arrows, reduced motion, swipe, automatic rotation, pause/resume and click-to-play mounting/unmounting.
- `npm run check:browser`: passed desktop/mobile navigation, all 47 public routes, homepage images, external destinations and missing-route 404. No application browser errors.

The adjacent screenshots show the five slides at desktop and mobile sizes. The hero test stubs the external iframe: it verifies the correct playlist URL and player lifecycle, not actual YouTube playback or live status. Automatic live/latest selection is deferred until a server resolver is implemented; see [setup instructions](../../../features/home/streaming.md).

Run the website first, then use `npm run check:hero`. Set `SITE_URL` when testing a port other than 3000.

After adding slides 4 and 5, lint, build, organization and hero checks passed again. The hero checks now cover both new destinations, all five mobile slides and wrapping from slide 5 to slide 1. Updated screenshots were captured against the development preview.
