# Public website component map

## Reference and intent

This is a migration of victorylutheran.org, not a redesign. The source capture is dated in `docs/migration/summary.json`. Desktop reference: 1440 × 1000; mobile: 390 × 844. Raw HTML, CSS, documents, fonts, photographs and screenshots are in `mirror/`. The application never imports that directory or executes its scripts.

The reference uses a 1140px content width, Petrona serif headings, Raleway body/navigation text and Montserrat uppercase labels/buttons. The palette is blue `#0366A5`, gold `#FDBE58`, dark `#232323`, gray `#F2F2F2`, cream `#FFF5E5` and pale blue `#E8F0FC`. Tablet and mobile breakpoints are 1024px and 767px. Photos/cards typically use 28px rounded corners.

## Reusable React model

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

## Content organization

The homepage now has a hand-authored five-slide hero under `features/home/pages/HomePage/components/`. Each slideshow component owns its folder. `HeroSlideshow` keeps its CSS Module for crossfade and specialized layout; `SlideshowControls`, `PromotionSlideContent` and `WorshipOnlinePreview` use Tailwind directly in TSX. The shared Footer now also uses Tailwind in TSX. Edit slide copy, images, service times and provider destinations in `features/home/config/hero.ts`. The homepage body now uses feature-owned Tailwind sections and shared HomeSection/HomeAction/HomeCard primitives; see the home feature README for editing locations. See [streaming setup](../../features/home/streaming.md) for the current playlist fallback and future live/latest integration.

- `content/generated/pages.json`: dated static public routes and typed content trees. `types/content.ts` defines the model. No CMS or database is involved.
- `content/generated/assets.json`: provenance mapping from source URLs to local assets. Downloads without filename extensions (such as `/jn_sl_1-application/`) are detected by content type and localized as PDFs.
- `content/generated/site.json`: original giving, social and map destinations.
- `styles/generated/reference-layout.css`: generated allowlisted visual declarations from page-specific reference styles. Source variables are renamed; wrappers/selectors target our React components. Legacy global/plugin CSS is not loaded. This retains source layout values without shipping a legacy runtime.
- `styles/globals.css`: shared tokens, base typography and resets. Component rules are colocated in each component folder and collected in styles/index.css.
- `styles/baseline.css`: small documented adaptations for the React implementation and readable mobile hero.
- `styles/generated/fonts.css`: local font-face declarations; no build-time Google Fonts request.
- `app/page.tsx`: delegates to `features/home/pages/HomePage`, preserving all visible sections in order.
- `app/(section)/<path>/page.tsx`: explicit route adapters grouped by feature, preserving public URLs. Each delegates to its own component under `features/<section>/pages/`. Unknown paths return 404; public aliases have explicit routes too.

The homepage order is hero, consolidated welcome/times, worship/current series, Connect & Grow, featured event, preschool/Mornings with Mommy, contact/resources, giving, footer. Other pages retain their captured content. The homepage uses prefixed Tailwind utilities without Preflight; the hero retains CSS Modules.

## Extraction boundary

`tools/site-mirror/migration/extract.mjs` compiles the mirror into our own semantic content model. It removes scripts, raw forms, plugin event handlers, unsupported controls and arbitrary source styles. It reconstructs the recognized visual declarations and converts media/accordions into React/native browser components. It is a migration tool, not an application runtime. Build and visitor requests require no production-site fetch.

Run `npm run migrate:extract` only when deliberately importing a new capture: generated content and layout files are replaced. Run `npm run migration:docs` afterward to update inventory/status notes. Hand-authored React primitives remain separate.

## Known baseline limits

See `../migration/issues.md` for the exact partial routes and source failures. No authentication, RBAC, admin portal, CMS, database, OAuth or submission backend was added. External providers remain external; podcast-feed continuity and original form handling must be planned before domain cutover. This is a shared baseline for later branches, not a deployment to production.

### Homepage styling ownership

Homepage presentation and shared Header, StickyHeader, Navigation, MobileNavigation, ResponsiveImage and Footer use `tw:` utilities in their TSX files. HeroSlideshow retains only its coordinated crossfade in a CSS Module; responsive framing is in TSX. Global fonts, design tokens and accessibility rules remain in CSS.

### Consistent inner-page heroes

`components/content/PageHero` owns the responsive height (440px mobile, 560px desktop minimum), left-aligned title, 1140px content width and image overlay. `config/pageHeroes.ts` preserves captured route titles/images. MigratedPage replaces only the original leading hero block; its body stays unchanged. Start Here uses the same component directly. Pages without a captured hero image use a deep-blue background; the homepage retains its slideshow. Long titles may increase the hero height rather than clip.
