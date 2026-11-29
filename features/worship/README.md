# worship

This feature owns the following pages and their composition. Each page has its own component folder.

- [WorshipPage](pages/WorshipPage/WorshipPage.tsx): `/worship/`
- [SermonsPage](pages/SermonsPage/SermonsPage.tsx): `/sermons/`
- [UnexpectedTruthsWorshipSeriesPage](pages/UnexpectedTruthsWorshipSeriesPage/UnexpectedTruthsWorshipSeriesPage.tsx): `/unexpected-truths-worship-series/`
- [WorshipSeriesExactlyWhatINeedPage](pages/WorshipSeriesExactlyWhatINeedPage/WorshipSeriesExactlyWhatINeedPage.tsx): `/worship-series-exactly-what-i-need/`
- [CommunionQuestionsPage](pages/CommunionQuestionsPage/CommunionQuestionsPage.tsx): `/communion-questions/`
- [WorshipSeriesLivingFreeInJesusPage](pages/WorshipSeriesLivingFreeInJesusPage/WorshipSeriesLivingFreeInJesusPage.tsx): `/worship-series-living-free-in-jesus/`
- [HolyWeekWorshipPage](pages/HolyWeekWorshipPage/HolyWeekWorshipPage.tsx): `/holy-week-worship/`
- [WorshipSeriesWhatMakesChristiansDifferentPage](pages/WorshipSeriesWhatMakesChristiansDifferentPage/WorshipSeriesWhatMakesChristiansDifferentPage.tsx): `/worship-series-what-makes-christians-different/`
- [PodcastPage](pages/PodcastPage/PodcastPage.tsx): `/podcast/`
- [PodcastContinueToConfessJesusAsLordSermonPage](pages/PodcastContinueToConfessJesusAsLordSermonPage/PodcastContinueToConfessJesusAsLordSermonPage.tsx): `/podcast/continue-to-confess-jesus-as-lord-sermon/`
- [PodcastLivingFreeInJesusFreeFromTheLoveOfMoneySermonPage](pages/PodcastLivingFreeInJesusFreeFromTheLoveOfMoneySermonPage/PodcastLivingFreeInJesusFreeFromTheLoveOfMoneySermonPage.tsx): `/podcast/living-free-in-jesus-free-from-the-love-of-money-sermon/`
- [PodcastYourSufferingIsNotForNaughtSermonPage](pages/PodcastYourSufferingIsNotForNaughtSermonPage/PodcastYourSufferingIsNotForNaughtSermonPage.tsx): `/podcast/your-suffering-is-not-for-naught-sermon/`
- [PodcastLivingFreeInJesusFreeFromSelfWillSermonPage](pages/PodcastLivingFreeInJesusFreeFromSelfWillSermonPage/PodcastLivingFreeInJesusFreeFromSelfWillSermonPage.tsx): `/podcast/living-free-in-jesus-free-from-self-will-sermon/`
- [PodcastGodBePraisedYouCanSeeSermonPage](pages/PodcastGodBePraisedYouCanSeeSermonPage/PodcastGodBePraisedYouCanSeeSermonPage.tsx): `/podcast/god-be-praised-you-can-see-sermon/`
- [PodcastLivingFreeInJesusFreeFromLonelinessSermonPage](pages/PodcastLivingFreeInJesusFreeFromLonelinessSermonPage/PodcastLivingFreeInJesusFreeFromLonelinessSermonPage.tsx): `/podcast/living-free-in-jesus-free-from-loneliness-sermon/`
- [PodcastDontDoubtTheLordIsAmongUsSermonPage](pages/PodcastDontDoubtTheLordIsAmongUsSermonPage/PodcastDontDoubtTheLordIsAmongUsSermonPage.tsx): `/podcast/dont-doubt-the-lord-is-among-us-sermon/`
- [PodcastLivingFreeInJesusFreeFromFearPage](pages/PodcastLivingFreeInJesusFreeFromFearPage/PodcastLivingFreeInJesusFreeFromFearPage.tsx): `/podcast/living-free-in-jesus-free-from-fear/`
- [CategoryWorshipSeriesPage](pages/CategoryWorshipSeriesPage/CategoryWorshipSeriesPage.tsx): `/category/worship-series/`
- [PodcastsVictoryLutheranChurchSermonsPage](pages/PodcastsVictoryLutheranChurchSermonsPage/PodcastsVictoryLutheranChurchSermonsPage.tsx): `/podcasts/victory-lutheran-church-sermons/`

Place page-specific child components in `pages/<PageName>/components/<ComponentName>/`. Place components shared within this feature in `components/<ComponentName>/` when needed. Cross-feature primitives remain in root `components/`. Colocate styles and tests with their component.

Public pages use hand-authored TSX/Tailwind sections or EditorialPage with page-owned config/content.ts. The original generated snapshot remains a reference; extraction does not overwrite developer page configs.

## Online Worship editing

`pages/WorshipPage/components/` owns three sections: WorshipWatchSection (Sunday schedule, original playlist and YouTube archive), WorshipBulletin (local PDF and expandable preview), and WorshipResponseSection (original Connection Card and giving providers, compact contact link). Every component owns its folder.

Update the bulletin path in WorshipBulletin when a new PDF is available; the current file is the captured September 27, 2026 bulletin, not an automatic weekly feed. The playlist is the existing fallback and does not guarantee live-now/latest-stream selection. No API integration, new form handling or giving submissions were added. Original inbound anchors are retained.

## Site-wide modern layouts

Article, archive and informational pages use `components/content/EditorialPage` and own their copy in `pages/<PageName>/config/content.ts`. Keep page-specific content here and shared presentation in the shared component folders. Use TSX/Tailwind for new styling. The sermon-library aliases share `features/worship/config/sermonLibrary.ts`. Legacy captured CSS is no longer loaded or regenerated.
