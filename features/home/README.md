# home

This feature owns the following pages and their composition. Each page has its own component folder.

- [HomePage](pages/HomePage/HomePage.tsx): `/`

Place page-specific child components in `pages/<PageName>/components/<ComponentName>/`. Place components shared within this feature in `components/<ComponentName>/` when needed. Cross-feature primitives remain in root `components/`. Colocate styles and tests with their component.

The homepage replaces the captured hero with a five-slide `HeroSlideshow`; the remaining body uses the original migration snapshot through `getPublicPage`. This folder is the hand-authored composition entry point; extraction does not overwrite it. Do not copy shared shell or renderer components into this feature.

Slides run in this order: welcome, worship times, online worship, featured event, Victory Preschool. Update `heroConfig.event` when the featured event changes; this is an editorial selection, not an automatic calendar feed. `PromotionSlideContent` owns the shared event/preschool layout and preserves uncropped artwork. The calendar link stays internal; the preschool link stays external.

Edit slideshow copy, local imagery, worship times and timing in [config/hero.ts](config/hero.ts). The components have their own folders under `pages/HomePage/components/`. Read [streaming.md](streaming.md) for the current click-to-play playlist fallback and future automatic live/latest integration setup.

The original homepage body follows directly after the slideshow. The featured event has separate event-details and calendar actions; the VPK slide links to program information. No tour-booking action is included. See [asset provenance](assets.md) for the locally stored preschool garden photo.
