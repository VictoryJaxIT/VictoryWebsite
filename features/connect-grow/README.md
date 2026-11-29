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

Place page-specific child components in `pages/<PageName>/components/<ComponentName>/`. Place components shared within this feature in `components/<ComponentName>/` when needed. Cross-feature primitives remain in root `components/`. Colocate styles and tests with their component.

The current page body uses the original migration snapshot through `getPublicPage`. This folder is the hand-authored composition entry point; extraction does not overwrite it. Do not copy shared shell or renderer components into this feature.
