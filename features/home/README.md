# home

This feature owns the homepage and its carousel.

- [HomePage](pages/HomePage/HomePage.tsx): `/`

## What the homepage renders

`HomePage` renders `HeroSlideshow`, then the captured victorylutheran.org body from `content/generated/pages.json` through `PageContent`. Everything below the hero is the production markup and stylesheet, so the homepage matches the live church site. The only hand-authored part is the carousel; do not replace the captured body with new sections.

The captured homepage hero block is skipped, because the carousel occupies that space. The rest of the captured page is untouched.

## Carousel

`pages/HomePage/components/HeroSlideshow/HeroSlideshow.tsx` renders five slides: welcome, worship times, online worship, featured event, and Victory Preschool. Wide screens grow the hero from 675px to 960px, and displays wider than 1920px use a centered photo with blurred side extensions. The preschool zoom applies only on mobile. `HeroSlideshow.module.css` contains only the crossfade timing and reduced-motion behavior.

Slides run in this order: welcome, worship times, online worship, featured event, Victory Preschool. Update `heroConfig.event` when the featured event changes; this is an editorial selection, not an automatic calendar feed. `PromotionSlideContent` owns the shared event/preschool layout and preserves uncropped artwork. The calendar link stays internal; the preschool link stays inside this site at `/preschool/`.

Edit slideshow copy, local imagery, worship times and timing in [config/hero.ts](config/hero.ts). Staff can also edit the slides in the browser-only editor pilot; see [slideshow-pilot.md](../../docs/staff/slideshow-pilot.md). The production copy is `config/slideshow-defaults.json`, validated by `lib/slideshow/schema.ts` and typed in `types/slideshow.ts`.

Component folders under `pages/HomePage/components/`:

- `HeroSlideshow`: slide rotation, keyboard controls, fixed layout and video behavior.
- `SlideshowControls`: play/pause and slide selection controls.
- `PromotionSlideContent`: shared event and preschool slide layout.
- `WorshipOnlinePreview`: click-to-play online worship preview.

Read [streaming.md](streaming.md) for the current click-to-play playlist fallback and future automatic live/latest integration setup. See [asset provenance](assets.md) for the locally stored preschool garden photo.

## Styling

The carousel controls and promotional layouts use the prefixed Tailwind utilities from `styles/tailwind.css`; the crossfade stays in the local CSS Module. The rest of the homepage is covered by the captured reference stylesheet and `styles/baseline.css`. Keep global tokens, font declarations, resets and accessibility defaults in `styles/globals.css`.
