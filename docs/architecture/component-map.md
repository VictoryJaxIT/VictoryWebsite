# Public website component map

## Reference and intent

The public church pages are a faithful replica of <https://victorylutheran.org/>. They render the captured content tree with `MigratedPage` / `PageContent` / `ContentNode` and the generated stylesheet `styles/generated/reference-layout.css`, adapted by `styles/baseline.css`. The homepage replaces only the captured hero with `HeroSlideshow`; the rest of the homepage body is the captured markup. The announcement banner is disabled in `config/announcement.ts`.

The `/preschool/` section lives inside the same site and uses the same visual vocabulary — church palette, Petrona headings, Raleway body, 1140px page width, the `.page-header` banner treatment and the `.button` style — without the captured `b-p*` node classes. It is hand-authored.

The reference uses a 1140px content width, Petrona serif headings, Raleway body/navigation text and Montserrat uppercase labels/buttons. The palette is blue `#0366A5`, gold `#FDBE58`, dark `#232323`, gray `#F2F2F2`, cream `#FFF5E5` and pale blue `#E8F0FC`. Tablet and mobile breakpoints are 1024px and 767px. Photos/cards typically use 28px rounded corners.

- Every public route delegates to a named page folder under `features/<feature>/pages/<PageName>/`.
- Church pages read `content/generated/pages.json` through `lib/content/pages.ts` and render it with `components/content/MigratedPage`.
- `ContentNode` maps captured blocks to the generated `b-<key>` classes; `PageContent` renders the node list; `Hero` and `ContentSection` handle captured hero and section blocks.
- `PageHeader` is the fallback heading for captured pages without a hero. `CallToAction` is the shared button link.
- `components/layout` (Header, Footer, StickyHeader), `components/navigation` and `components/media` are shared chrome for every route, church and preschool.
- `features/preschool/components` holds the preschool page frame, section, grid, card, split, actions, subnav and contact block. Its presentation lives in `styles/preschool.css`.
- The three sermon-library aliases share `features/worship/config/sermonLibrary.ts` to avoid content drift.

| Component               | Production pattern                                                            | Implementation                                                                                                               |
| ----------------------- | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| Header                  | Gold announcement, social links, preschool/giving pills, white logo over hero | Server-rendered shared header; local logo and original destinations                                                          |
| StickyHeader            | Header darkens and logo shrinks after scrolling                               | Small client component with passive scroll listener                                                                          |
| Navigation              | Six primary entries, Connect & Grow/About submenus                            | Shared navigation data, Next links, keyboard-operable details/summary                                                        |
| MobileNavigation        | Collapsed menu and nested submenus                                            | Client toggle, aria-expanded, Escape close and focus return; closes on navigation                                            |
| Footer                  | Dark background, logo/contact details, quicklinks, map and copyright          | Shared footer with external map, telephone and email links                                                                   |
| Hero                    | Large banner/photo with white page heading                                    | Reusable section with local CSS background image and one h1                                                                  |
| PageHeader              | Page heading for older posts and archive templates                            | Fallback title when the captured content has no hero                                                                         |
| ContentSection          | Full-width color bands, boxed rows, overlapping photo/text panels             | Recursive layout component with optional 1140px inner container                                                              |
| CallToAction / SiteLink | Blue filled or outlined rounded buttons; ordinary links                       | Shared internal/external link handling; assets use ordinary anchors                                                          |
| ResponsiveImage         | Local photos, staff portraits, ministry cards and logos                       | next/image with intrinsic dimensions and responsive CSS; lazy below fold; unoptimized local assets preserve original formats |
| PageContent             | Headings, paragraphs, lists, cards, tables, media, FAQs                       | Typed, inert content tree; allowlisted tags rendered through React, never raw source HTML                                    |
| MediaPlayer             | Castos sermon audio                                                           | Native audio, speed selector, download and copy episode link; no legacy player runtime                                       |
| Accordion nodes         | Visitor FAQs, ministry FAQs and worship sections                              | Native details/summary; content works without a plugin                                                                       |
| Calendar nodes          | Desktop month and mobile agenda embeds                                        | Responsive wrappers around the original public Google Calendar URLs                                                          |
| Document nodes          | Worship bulletin PDF.js viewer                                                | Local PDF iframe with an always-available download link                                                                      |
| Form-link nodes         | Forminator registration/connection card                                       | Honest links to existing public forms; no pretend local submission                                                           |

- Church pages: keep the captured class names and the generated reference stylesheet. Put hand-authored visual corrections in `styles/baseline.css`, not in new design components.
- Preschool pages: use the components in `features/preschool/components` and the classes in `styles/preschool.css`. Do not add `tw:` utilities or page-specific stylesheets.
- Chrome components keep colocated CSS imported by `styles/index.css`, in its documented cascade order.
- Tailwind remains installed for the homepage slideshow utilities and the staff editor preview. It is not the default for public pages.
- CSS Modules are reserved for animations such as the homepage hero crossfade.

`migrate:extract` regenerates the captured content snapshot, local assets, fonts and `reference-layout.css` from `mirror/`. Do not hand-edit the generated stylesheet; the extraction rules live in `tools/site-mirror/migration/extract.mjs`. No database, authentication, CMS or admin portal is introduced.

See `remaining-pages-modernization.json` for historical records of a retired redesign. Use `npm run lint`, `npm run build`, `npm run check:organization`, `npm run check:content` and the browser validation scripts after shared changes.
