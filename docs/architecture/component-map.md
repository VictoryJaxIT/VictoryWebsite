# Public website component map

## Current design standard

The initial public mirror remains in `mirror/` for reference. The public application now uses the approved modern layout: shared photo heroes, alternating white/pale-blue sections, Petrona headings, Raleway body text, compact gold primary/blue secondary actions and rounded local imagery. No WordPress runtime or captured layout stylesheet is shipped.

## Ownership

- Every public route delegates to a named page folder under `features/<feature>/pages/<PageName>/`.
- Home, Start Here, Next Steps, Worship Online and the principal Connect & Grow pages have dedicated section components in their own folders.
- Contact Us has dedicated ContactOverview and StaffContacts sections with public contact data in its own config folder.
- Informational pages, staff profiles, event articles, sermon episodes and archives use `components/content/EditorialPage`. Their section order and semantic copy live beside each page in `config/content.ts`.
- `EditorialContent` renders node lists; `EditorialNode` owns rich text, local images, FAQ disclosures, provider embeds, calendar variants, documents and audio. Each component has its own folder.
- The three sermon-library aliases share `features/worship/config/sermonLibrary.ts` to avoid content drift.
- `PageHero`, `SectionHeading`, `SectionFrame`, `SectionPhoto`, `ActionLink` and `ActionGroup` define shared spacing, typography, framing and actions. Hero image choices live in `config/pageHeroes.ts`.
- Header/navigation/mobile navigation and Footer remain shared layout components. The homepage retains its five-slide hero.

## Styling

Use `tw:` Tailwind utilities directly in TSX. No page-specific stylesheet is needed for the modernized pages. Remaining global CSS is limited to resets, design tokens, local font faces, accessibility and the homepage slideshow transition. The obsolete generated reference stylesheet and renderer have been removed. Do not recreate captured `b-p*` selectors.

## Content and integrations

The page configs preserve semantic source content, links, files and provider URLs. Duplicate responsive copies of beliefs are consolidated. Empty layout wrappers and repeated large Contact Us panels are replaced by compact contact prompts. Portraits and posters remain uncropped. Calendar uses month view on desktop and agenda on mobile; media players retain playback speed, copy and download controls. External forms remain external and their migration limitations remain documented.

`migrate:extract` updates the reference content snapshot, assets and local fonts only. It no longer generates legacy layout CSS or overwrites page configs. Reconcile new captures into page-owned configs deliberately. No database, authentication, CMS or admin portal is introduced.

See `remaining-pages-modernization.json` for the pages moved to the shared editorial layouts. Use `npm run lint`, `npm run build`, `npm run check:organization`, `npm run check:content` and the browser validation scripts after shared changes.
