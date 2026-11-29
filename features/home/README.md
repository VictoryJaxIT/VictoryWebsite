# home

Wide-screen hero framing lives in `pages/HomePage/components/HeroSlideshow/HeroSlideshow.tsx`: the desktop height grows from 675px to 960px, and displays wider than 1920px use a centered photo with blurred side extensions to avoid excessive cropping. The preschool zoom applies only on mobile. The CSS Module now contains only the crossfade timing and reduced-motion behavior.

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

Mobile sections use tighter padding and shorter photo crops while retaining the desktop spacing. Artwork uses a rounded, uncropped frame. Groups and Bible Studies use locally captured Victory photos. The Get Involved card points to the existing next-steps page for service and membership information.

Slideshow controls, promotional slide content and the online preview now keep their presentation in TSX using Tailwind; the hero crossfade stays in its CSS Module. The shared footer is also styled in `components/layout/Footer/Footer.tsx`. The four superseded component stylesheets have been removed; generated migration CSS remains untouched.

`HomeActionGroup` is the shared action pattern for every body section and ministry card: one gold primary action, compact blue secondary actions, and optional small supporting links. Place it immediately after the associated description; avoid isolated links beneath photos or separate rows outside their owning card. `HomeAction` owns button appearance, and `HomeActionGroup` owns spacing and hierarchy. The approved hero and footer keep their specialized navigation layouts.

## Styling ownership

Homepage sections, hero layout/imagery, controls, video preview, shared header, desktop/mobile navigation, responsive images and footer use Tailwind utilities inside their TSX components. Header scroll state is exposed through `data-scrolled`; its children use Tailwind group variants for compact styling. Existing class names remain as browser-test hooks.

Keep global tokens, font declarations, resets and accessibility defaults in CSS. The small `HeroSlideshow.module.css` retains the coordinated incoming/outgoing fade. Generated reference styles and other pages are outside this conversion. Tailwind still generates CSS; this is component-colocated styling, not JavaScript-driven layout.

The HomeSection, HomeSectionHeading, HomeAction, HomeActionGroup, HomePhoto and HomeCard exports now alias shared implementations in `components/content` (SectionFrame, SectionHeading, ActionLink, ActionGroup, SectionPhoto and PhotoCard). Edit shared presentation there so the homepage and Start Here stay consistent.
