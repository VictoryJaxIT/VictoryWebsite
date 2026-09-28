# about

This feature owns the following pages and their composition. Each page has its own component folder.

- [BeliefsPage](pages/BeliefsPage/BeliefsPage.tsx): `/beliefs/`
- [AboutPage](pages/AboutPage/AboutPage.tsx): `/about/`
- [StaffPage](pages/StaffPage/StaffPage.tsx): `/staff/`
- [ContactPage](pages/ContactPage/ContactPage.tsx): `/contact/`
- [PrivacyPage](pages/PrivacyPage/PrivacyPage.tsx): `/privacy/`

Place page-specific child components in `pages/<PageName>/components/<ComponentName>/`. Place components shared within this feature in `components/<ComponentName>/` when needed. Cross-feature primitives remain in root `components/`. Colocate styles and tests with their component.

The current page body uses the original migration snapshot through `getPublicPage`. This folder is the hand-authored composition entry point; extraction does not overwrite it. Do not copy shared shell or renderer components into this feature.
