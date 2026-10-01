# connect-grow

This feature owns the following pages and their composition. Each page has its own component folder.

- [StartingPointPage](pages/StartingPointPage/StartingPointPage.tsx): `/starting-point/`
- [GroupsAndClassesPage](pages/GroupsAndClassesPage/GroupsAndClassesPage.tsx): `/connect/`
- [BibleStudiesPage](pages/BibleStudiesPage/BibleStudiesPage.tsx): `/study/`
- [MorningsWithMommyPage](pages/MorningsWithMommyPage/MorningsWithMommyPage.tsx): `/mwm/`
- [YouthGroupPage](pages/YouthGroupPage/YouthGroupPage.tsx): `/youth/`
- [EventRecapYouthGroupGameNightPage](pages/EventRecapYouthGroupGameNightPage/EventRecapYouthGroupGameNightPage.tsx): `/event-recap-youth-group-game-night/`
- [TeenBibleStudyOpportunityPage](pages/TeenBibleStudyOpportunityPage/TeenBibleStudyOpportunityPage.tsx): `/teen-bible-study-opportunity/`
- [YouthCanEarnSupportForCampSouthAttendanceFeesPage](pages/YouthCanEarnSupportForCampSouthAttendanceFeesPage/YouthCanEarnSupportForCampSouthAttendanceFeesPage.tsx): `/youth-can-earn-support-for-camp-south-attendance-fees/`
- [CategoryYouthGroupPage](pages/CategoryYouthGroupPage/CategoryYouthGroupPage.tsx): `/category/youth-group/`

Place page-specific child components in `pages/<PageName>/components/<ComponentName>/`. Place components shared within this feature in `components/<ComponentName>/` when needed. Cross-feature primitives remain in root `components/`. Use `tw:` Tailwind utilities directly in TSX for component styling. Colocate tests when needed; add a CSS module only when a behavior cannot be expressed cleanly with utilities.

Pages other than `/connect/` use the original migration snapshot through `getPublicPage`. This folder is the hand-authored composition entry point; extraction does not overwrite it. Do not copy shared shell or renderer components into this feature.

## Groups and Classes editing guide

`pages/GroupsAndClassesPage` now owns the hand-authored TSX/Tailwind page. Edit class descriptions and schedules in `config/classes.ts`; edit each section in its named component folder. Shared hero, section frames, images and action styles come from `components/content`. Original fragment links are retained. No intro jump-link strip or tour-booking action is included.

Editorial review: the captured St. Johns study heading says first/fourth Wednesdays but its body says weekly, so the page directs visitors to confirm times. Ladies of Victory and both Choir/Handbells entries contain only placeholder copy in the capture; their names remain with a contact invitation, without invented program details. Catechism's two `#` links have been replaced with a real contact link. Verify all captured schedules before publishing.

### Styling policy

Groups and Classes has no page-specific CSS files, CSS imports or inline style objects. Layout, spacing, colors, responsive behavior and image presentation live in `tw:` utility classes in each component's TSX file. Keep this convention when editing the page; reuse the shared content components for consistent presentation.

Tailwind still generates CSS for the browser. Shared styles remain necessary for font loading, design tokens, resets and accessibility defaults. The global captured reference stylesheet supports other pages still using the migration renderer; do not remove it as part of changes to `/connect/`.
