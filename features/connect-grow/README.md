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

Public pages use hand-authored TSX/Tailwind sections or EditorialPage with page-owned config/content.ts. The original generated snapshot remains a reference; extraction does not overwrite developer page configs.

## Groups and Classes editing guide

`pages/GroupsAndClassesPage` now owns the hand-authored TSX/Tailwind page. Edit class descriptions and schedules in `config/classes.ts`; edit each section in its named component folder. Shared hero, section frames, images and action styles come from `components/content`. Original fragment links are retained. No intro jump-link strip or tour-booking action is included.

Editorial review: the captured St. Johns study heading says first/fourth Wednesdays but its body says weekly, so the page directs visitors to confirm times. Ladies of Victory and both Choir/Handbells entries contain only placeholder copy in the capture; their names remain with a contact invitation, without invented program details. Catechism's two `#` links have been replaced with a real contact link. Verify all captured schedules before publishing.

### Styling policy

Groups and Classes has no page-specific CSS files, CSS imports or inline style objects. Layout, spacing, colors, responsive behavior and image presentation live in `tw:` utility classes in each component's TSX file. Keep this convention when editing the page; reuse the shared content components for consistent presentation.

Tailwind still generates CSS for the browser. Shared styles remain necessary for font loading, design tokens, resets and accessibility defaults. The global captured reference stylesheet supports other pages still using the migration renderer; do not remove it as part of changes to `/connect/`.

## Starting Point editing guide

`pages/StartingPointPage` uses shared PageHero and two dedicated TSX/Tailwind sections: ClassIntroduction and RegistrationSection. The original local portrait is preserved without cropping; the hero uses a local class photo. No page-specific CSS is needed.

Registration remains external at `https://victorylutheran.org/starting-point/`. The captured Forminator module 5313 relies on WordPress AJAX and is not reproduced locally. No submissions were tested. Replace the destination with an approved standalone registration service before deploying to that same domain, otherwise it would point back to this page. Contact Us is the fallback.

Starting Point legacy layout cleanup: the extractor excludes captured page 5289 styles, and its unused `.b-p5289-*` rules have been removed from the global reference bundle. Keep this exclusion while the page uses its hand-authored composition.

## Bible Studies editing guide

`pages/BibleStudiesPage/config/studies.ts` owns the captured topics, schedules, local PDF and public Zoom link/passcode. Dedicated section folders use shared TSX/Tailwind components. The legacy page 4751 CSS is excluded by the extractor and removed from the reference bundle. Zoom remains external; do not join meetings as part of automated testing.

Confirm topics and times with staff before publishing. St. Johns County has conflicting captured times: `/study/` says first/fourth Wednesdays at 6:30pm while `/connect/` says 7pm and also weekly. The draft uses contact guidance until clarified. All three neighborhood study topics are retained.

## Mornings with Mommy editing guide

`pages/MorningsWithMommyPage/config/program.ts` owns registration/email links, captured FAQs, staff and session themes. Each section is TSX/Tailwind in its own folder. The extractor excludes legacy page 6293 CSS. Google Forms stays external; no submission was made during validation.

Session dates are the captured September/October schedule, displayed as Session Themes rather than dynamically claiming they are upcoming. Confirm dates/year, availability, price and staff before publishing; update this static configuration when the program schedule changes. FAQs preserve all four original answers. Theme artwork remains uncropped.

## Youth Group editing guide

`pages/YouthGroupPage` owns the TSX/Tailwind composition; each section has its own folder and `config/youth.ts` holds news cards. The page retains all three captured news destinations, the event poster and map link. October 11, 2025 is an archived event (year from the captured poster asset), not upcoming. The broken `#` signup is replaced with current calendar/contact guidance. Confirm new event details with staff before promoting them. Introductory age range/monthly activities come from the captured `/connect/` page. Legacy page 5340 styles are removed and excluded by the extractor.

## Site-wide modern layouts

Article, archive and informational pages use `components/content/EditorialPage` and own their copy in `pages/<PageName>/config/content.ts`. Keep page-specific content here and shared presentation in the shared component folders. Use TSX/Tailwind for new styling. The sermon-library aliases share `features/worship/config/sermonLibrary.ts`. Legacy captured CSS is no longer loaded or regenerated.
