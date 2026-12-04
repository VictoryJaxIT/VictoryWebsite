# Project structure and collaboration

```text
app/                              Next.js route/layout conventions only
  (about)/staff/page.tsx           Thin route adapter; group does not change URL
  page.tsx                        Homepage route adapter
  layout.tsx                      Global shell and stylesheet entry
  not-found.tsx                   Unknown-route response
features/                         Page composition organized by navigation section
  new-here/
  next-steps/
  worship/
  connect-grow/
  calendar-events/
  about/
  home/
  resources/
  preschool/                      Church-styled preschool section
components/                       Cross-feature reusable UI
  content/
    CallToAction/                 Shared button link
    ContentNode/                  Captured node renderer
    ContentSection/               Captured section frame
    Hero/                         Captured hero block
    MigratedPage/                 Church page frame
    PageContent/                  Captured node list
    PageHeader/                   Fallback heading for captured pages
  layout/
    AnnouncementBanner/           Disabled until content is confirmed
    Footer/
    Header/
    StickyHeader/
  media/
    MediaPlayer/
    ResponsiveImage/
  navigation/
    MobileNavigation/
    Navigation/
    SiteLink/
config/navigation.ts              Shared desktop/mobile navigation data
content/generated/                Captured content, assets and integrations
lib/content/                      Server-only access to the snapshot
types/content.ts                  Shared TypeScript content contracts
styles/
  index.css                       Explicit stylesheet import order
  globals.css                     Reset, shared tokens and base typography
  baseline.css                    Hand-authored fixes on top of the captured layout
  preschool.css                   Preschool section presentation
  generated/                      Imported reference layout and font declarations
public/assets/victory/            Captured local visitor-facing assets
public/assets/preschool/          Preschool photos and PDFs
tools/site-mirror/
  mirror.mts                      Public-only, rate-limited mirror entry point
  migration/                      Snapshot extraction and inventory generation
  reference/                      Production screenshot capture
  validation/                     Content, browser and all-page checks
docs/
  architecture/                   Component model and project conventions
  migration/                      Inventory, issues and validation evidence
  preschool/                      Preschool source dispositions and cutover map
mirror/                           Ignored raw reference captures
```

Each component directory has `ComponentName.tsx` and `index.ts`, plus colocated CSS only when it is clearer for specialized behavior. Components do not share implementation files. Imports use the component's folder path. Static configuration is separate from rendering and browser behavior.

Church pages render the captured content tree and generated reference layout CSS, so their markup and class names are intentionally not hand-written. The preschool section is hand-authored TSX that reuses the church tokens. Tailwind remains installed for the homepage slideshow utilities and the staff editor preview only. Global CSS retains tokens, resets and accessibility defaults; the homepage CSS Module retains coordinated fade timing.

The captured content is deliberately static for this baseline. Application code reads it through `lib/content`, keeping routes and shell components independent from the storage layout. No CMS, database or account system is introduced. A future content-layer change can replace these server-only accessors without moving every component.

## Working together

1. Read AGENTS.md and the installed Next.js documentation before changing framework behavior.
2. Put component changes in that component's folder. Use domain subfolders for new features.
3. Share types through `types/`, static settings through `config/`, and non-UI data helpers through `lib/`. Avoid generic dumping-ground folders or cross-component private imports.
4. Coordinate snapshot reimports: `npm run migrate:extract` replaces generated JSON/CSS. Run it only on a completed mirror, and regenerate docs afterward.
5. Run `npm run lint`, `npm run build` and the relevant validation commands. Do not submit real forms or donations as tests.
6. Keep production content fidelity distinct from future redesigns or backend work. Consult the issue register before domain cutover.

Production tracks `main`; ongoing work happens on the `Development` branch and its Netlify site. Both branches render the church replica.

## Navigation-section ownership

Each feature has a dedicated `pages/<PageName>/` component folder. Page-specific child components belong inside that page folder; section-wide components belong under the feature's `components/`. Shared site primitives remain in root `components/`. See [feature conventions](../../features/README.md) and the [complete route map](route-map.md). Existing source URLs are unchanged.
