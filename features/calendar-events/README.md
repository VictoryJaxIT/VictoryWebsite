# calendar-events

This feature owns the following pages and their composition. Each page has its own component folder.

- [TrunkOrTreat2026Page](pages/TrunkOrTreat2026Page/TrunkOrTreat2026Page.tsx): `/trunk-or-treat-2026/`
- [CalendarPage](pages/CalendarPage/CalendarPage.tsx): `/calendar/`
- [Event2026EasterFestivalPage](pages/Event2026EasterFestivalPage/Event2026EasterFestivalPage.tsx): `/2026-easter-festival/`
- [VictoryGolfTournament2026Page](pages/VictoryGolfTournament2026Page/VictoryGolfTournament2026Page.tsx): `/victory-golf-tournament-2026/`
- [Vbs2026Page](pages/Vbs2026Page/Vbs2026Page.tsx): `/vbs-2026/`
- [VictoryBeachCleanupPage](pages/VictoryBeachCleanupPage/VictoryBeachCleanupPage.tsx): `/victory-beach-cleanup/`
- [LitterPickupNov2026Page](pages/LitterPickupNov2026Page/LitterPickupNov2026Page.tsx): `/litter-pickup-nov-2026/`
- [CategoryNewsAndEventsPage](pages/CategoryNewsAndEventsPage/CategoryNewsAndEventsPage.tsx): `/category/news-and-events/`
- [CategoryUncategorizedPage](pages/CategoryUncategorizedPage/CategoryUncategorizedPage.tsx): `/category/uncategorized/`
- [AuthorAdminPage](pages/AuthorAdminPage/AuthorAdminPage.tsx): `/author/admin/`

Place page-specific child components in `pages/<PageName>/components/<ComponentName>/`. Place components shared within this feature in `components/<ComponentName>/` when needed. Cross-feature primitives remain in root `components/`. Colocate styles and tests with their component.

The current page body uses the original migration snapshot through `getPublicPage`. This folder is the hand-authored composition entry point; extraction does not overwrite it. Do not copy shared shell or renderer components into this feature.

- [AuthorArchivePageTwo](pages/AuthorArchivePageTwo/AuthorArchivePageTwo.tsx): `/author/admin/page/2/` (discovered via document-level pagination during the mirror audit).
