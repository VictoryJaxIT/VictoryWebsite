# about

This feature owns the following pages and their composition. Each page has its own component folder.

- [BeliefsPage](pages/BeliefsPage/BeliefsPage.tsx): `/beliefs/`
- [AboutPage](pages/AboutPage/AboutPage.tsx): `/about/`
- [StaffPage](pages/StaffPage/StaffPage.tsx): `/staff/`
- [ContactPage](pages/ContactPage/ContactPage.tsx): `/contact/`
- [PrivacyPage](pages/PrivacyPage/PrivacyPage.tsx): `/privacy/`

Place page-specific child components in `pages/<PageName>/components/<ComponentName>/`. Place components shared within this feature in `components/<ComponentName>/` when needed. Cross-feature primitives remain in root `components/`. Colocate styles and tests with their component.

Public pages use hand-authored TSX/Tailwind sections or EditorialPage with page-owned config/content.ts. The original generated snapshot remains a reference; extraction does not overwrite developer page configs.

## Site-wide modern layouts

Article, archive and informational pages use `components/content/EditorialPage` and own their copy in `pages/<PageName>/config/content.ts`. Keep page-specific content here and shared presentation in the shared component folders. Use TSX/Tailwind for new styling. The sermon-library aliases share `features/worship/config/sermonLibrary.ts`. Legacy captured CSS is no longer loaded or regenerated.
