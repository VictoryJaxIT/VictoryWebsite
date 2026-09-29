# home

This feature owns the following pages and their composition. Each page has its own component folder.

- [HomePage](pages/HomePage/HomePage.tsx): `/`

Place page-specific child components in `pages/<PageName>/components/<ComponentName>/`. Place components shared within this feature in `components/<ComponentName>/` when needed. Cross-feature primitives remain in root `components/`. Colocate styles and tests with their component.

The homepage uses a five-slide `HeroSlideshow` followed by hand-authored Tailwind section components. The captured JSON is retained as reference rather than rendered on this page. This folder is the hand-authored composition entry point; extraction does not overwrite it. Do not copy shared shell or renderer components into this feature.

Slides run in this order: welcome, worship times, online worship, featured event, Victory Preschool. Update `heroConfig.event` when the featured event changes; this is an editorial selection, not an automatic calendar feed. `PromotionSlideContent` owns the shared event/preschool layout and preserves uncropped artwork. The calendar link stays internal; the preschool link stays external.

Edit slideshow copy, local imagery, worship times and timing in [config/hero.ts](config/hero.ts). The components have their own folders under `pages/HomePage/components/`. Read [streaming.md](streaming.md) for the current click-to-play playlist fallback and future automatic live/latest integration setup.

The consolidated welcome section follows directly after the slideshow. The featured event has separate event-details and calendar actions; the VPK slide links to program information. No tour-booking action is included. See [asset provenance](assets.md) for the locally stored preschool garden photo.

## Homepage section ownership

Each folder below is under `pages/HomePage/components/` and owns its content and layout:

- `WelcomeSection`: welcome copy, shared worship times and church-family photo.
- `WorshipSection`: worship introduction, series artwork/details and connection card. Update the series here when it changes.
- `ConnectSection`: groups, Bible studies and next-step cards.
- `EventsSection`: featured event using `config/hero.ts` for shared title, artwork and destinations.
- `FamiliesSection`: VPK/Preschool and Mornings with Mommy.
- `VisitSection`: contact, directions, office hours and resources.
- `GivingSection`: invitation and original giving provider link.

`HomeSection`, `HomeSectionHeading`, `HomePhoto`, `HomeAction` and `HomeCard` standardize widths, spacing, typography, photos and actions. They use `tw:` utilities; theme setup is in `styles/tailwind.css`. `HomePage.tsx` controls section order. No standalone quick-links strip or tour-booking action is added.
