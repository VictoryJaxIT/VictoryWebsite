# Public website component map

## Current design standard

The public church pages are a faithful replica of <https://victorylutheran.org/>. They render the captured content tree with `MigratedPage` / `PageContent` / `ContentNode` and the generated stylesheet `styles/generated/reference-layout.css`, adapted by `styles/baseline.css`. The homepage replaces only the captured hero with `HeroSlideshow`; the rest of the homepage body is the captured markup. The announcement banner is disabled in `config/announcement.ts`.

The `/preschool/` section lives inside the same site and uses the same visual vocabulary — church palette, Petrona headings, Raleway body, 1140px page width, the `.page-header` banner treatment and the `.button` style — without the captured `b-p*` node classes. It is hand-authored.

## Ownership

- Every public route delegates to a named page folder under `features/<feature>/pages/<PageName>/`.
- Church pages read `content/generated/pages.json` through `lib/content/pages.ts` and render it with `components/content/MigratedPage`.
- `ContentNode` maps captured blocks to the generated `b-<key>` classes; `PageContent` renders the node list; `Hero` and `ContentSection` handle captured hero and section blocks.
- `PageHeader` is the fallback heading for captured pages without a hero. `CallToAction` is the shared button link.
- `components/layout` (Header, Footer, StickyHeader), `components/navigation` and `components/media` are shared chrome for every route, church and preschool.
- `features/preschool/components` holds the preschool page frame, section, grid, card, split, actions, subnav and contact block. Its presentation lives in `styles/preschool.css`.
- The three sermon-library aliases share `features/worship/config/sermonLibrary.ts` to avoid content drift.

## Styling

- Church pages: keep the captured class names and the generated reference stylesheet. Put hand-authored visual corrections in `styles/baseline.css`, not in new design components.
- Preschool pages: use the components in `features/preschool/components` and the classes in `styles/preschool.css`. Do not add `tw:` utilities or page-specific stylesheets.
- Chrome components keep colocated CSS imported by `styles/index.css`, in its documented cascade order.
- Tailwind remains installed for the homepage slideshow utilities and the staff editor preview. It is not the default for public pages.
- CSS Modules are reserved for animations such as the homepage hero crossfade.

`migrate:extract` regenerates the captured content snapshot, local assets, fonts and `reference-layout.css` from `mirror/`. Do not hand-edit the generated stylesheet; the extraction rules live in `tools/site-mirror/migration/extract.mjs`. No database, authentication, CMS or admin portal is introduced.

See `remaining-pages-modernization.json` for historical records of a retired redesign. Use `npm run lint`, `npm run build`, `npm run check:organization`, `npm run check:content` and the browser validation scripts after shared changes.
