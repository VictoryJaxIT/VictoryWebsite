# preschool

This feature owns the Victory Preschool section, rebuilt from victorypreschool.org as part of the church site. Each route has its own component folder and an explicit route adapter under `app/(preschool)/preschool/`.

- [PreschoolHomePage](pages/PreschoolHomePage/PreschoolHomePage.tsx): `/preschool/`
- [Preschool3sPage](pages/Preschool3sPage/Preschool3sPage.tsx): `/preschool/3s/`
- [PreschoolVpkPage](pages/PreschoolVpkPage/PreschoolVpkPage.tsx): `/preschool/vpk/`
- [PreschoolCurriculumPage](pages/PreschoolCurriculumPage/PreschoolCurriculumPage.tsx): `/preschool/curriculum/`
- [PreschoolTuitionPage](pages/PreschoolTuitionPage/PreschoolTuitionPage.tsx): `/preschool/tuition/`
- [PreschoolTeamPage](pages/PreschoolTeamPage/PreschoolTeamPage.tsx): `/preschool/team/`
- [PreschoolTourPage](pages/PreschoolTourPage/PreschoolTourPage.tsx): `/preschool/tour/`
- [PreschoolCalendarPage](pages/PreschoolCalendarPage/PreschoolCalendarPage.tsx): `/preschool/calendar/`
- [PreschoolFamilyResourcesPage](pages/PreschoolFamilyResourcesPage/PreschoolFamilyResourcesPage.tsx): `/preschool/family-resources/`
- [PreschoolHandbookPage](pages/PreschoolHandbookPage/PreschoolHandbookPage.tsx): `/preschool/handbook/`
- [PreschoolNewsletterPage](pages/PreschoolNewsletterPage/PreschoolNewsletterPage.tsx): `/preschool/newsletter/`
- [PreschoolContactPage](pages/PreschoolContactPage/PreschoolContactPage.tsx): `/preschool/contact/`

## Where to edit

| Change                                                    | File                                                        |
| --------------------------------------------------------- | ----------------------------------------------------------- |
| Address, phone, email, hours, social links, tour form URL | [config/program.ts](config/program.ts)                      |
| Staff names, roles, portraits, bios                       | `team` export in [config/program.ts](config/program.ts)     |
| Section menu labels and order                             | `preschoolRoutes` in [config/program.ts](config/program.ts) |
| Page hero image                                           | [config/pageHeroes.ts](../../config/pageHeroes.ts)          |
| One page's layout and copy                                | `pages/<PageName>/<PageName>.tsx`                           |
| Section menu and contact block                            | [components/](components/)                                  |

Shared facts belong in `config/program.ts`; do not copy phone numbers or addresses into individual pages. Source copy and the mapping from the old preschool URLs are recorded in [docs/preschool/source-content.md](../../docs/preschool/source-content.md).

## Content sources and assets

- Images and PDFs are local under `public/assets/preschool/`. The handbook (8 MB), calendar image, newsletter samples and family-resource PDFs were downloaded from the old site so nothing depends on it after retirement.
- The tour page embeds the preschool's live MinistryForms endpoint. It is a third-party dependency; if the preschool changes or loses that account, update `tourEmbedUrl`.
- Tuition, hours and staff details were captured in December 2026 and need periodic review with the director.
- Testimonials had no content on the source site, so the landing page links to Facebook reviews instead of inventing quotes.

## Editing rules

Use `tw:` Tailwind utilities directly in TSX. Alternate `SectionFrame` tones, keep one `PageHero` plus `PreschoolSubnav` at the top of every page, and reuse `components/content` primitives for sections and actions. Do not add page-specific CSS files.
