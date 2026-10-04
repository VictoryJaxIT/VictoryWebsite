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
components/                       Cross-feature reusable UI
  content/
    CallToAction/
    EditorialNode/                Semantic content and integration renderer
    ContentSection/
    Hero/
    EditorialContent/
    EditorialPage/                Shared modern page frame
    PageHeader/
  layout/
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
  tailwind.css                    Prefixed utilities and shared theme
  generated/                      Imported reference layout and font declarations
public/assets/victory/            Captured local visitor-facing assets
tools/site-mirror/
  mirror.mts                      Public-only, rate-limited mirror entry point
  migration/                      Snapshot extraction and inventory generation
  reference/                      Production screenshot capture
  validation/                     Content, browser and all-page checks
docs/
  architecture/                   Component model and project conventions
  migration/                      Inventory, issues and validation evidence
mirror/                           Ignored raw reference captures
```

Each component directory has `ComponentName.tsx` and `index.ts`, plus colocated CSS only when it is clearer for specialized behavior. Components do not share implementation files. Imports use the component's folder path. Static configuration is separate from rendering and browser behavior.

Public layouts use TSX/Tailwind with page-owned config/content.ts for articles and informational pages. Shared EditorialPage, EditorialContent and EditorialNode components replace the legacy renderer. The cascade is globals, Tailwind and local fonts. Captured layout CSS is no longer shipped or regenerated. Global CSS retains tokens, resets and accessibility defaults; the homepage CSS Module retains coordinated fade timing.

The captured content is deliberately static for this baseline. Application code reads it through `lib/content`, keeping routes and shell components independent from the storage layout. No CMS, database or account system is introduced. A future content-layer change can replace these server-only accessors without moving every component.

## Working together

1. Read AGENTS.md and the installed Next.js documentation before changing framework behavior.
2. Put component changes in that component's folder. Use domain subfolders for new features.
3. Share types through `types/`, static settings through `config/`, and non-UI data helpers through `lib/`. Avoid generic dumping-ground folders or cross-component private imports.
4. Coordinate snapshot reimports: `npm run migrate:extract` replaces generated JSON/CSS. Run it only on a completed mirror, and regenerate docs afterward.
5. Run `npm run lint`, `npm run build` and the relevant validation commands. Do not submit real forms or donations as tests.
6. Keep production content fidelity distinct from future redesigns or backend work. Consult the issue register before domain cutover.

No development branches were created or changed for this task; the baseline remains on `main`.

## Navigation-section ownership

Each feature has a dedicated `pages/<PageName>/` component folder. Page-specific child components belong inside that page folder; section-wide components belong under the feature's `components/`. Shared site primitives remain in root `components/`. See [feature conventions](../../features/README.md) and the [complete route map](route-map.md). Existing source URLs are unchanged.
