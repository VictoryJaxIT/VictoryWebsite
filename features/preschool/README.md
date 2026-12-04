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
- [PreschoolReviewsPage](pages/PreschoolReviewsPage/PreschoolReviewsPage.tsx): `/preschool/reviews/`
- [PreschoolContactPage](pages/PreschoolContactPage/PreschoolContactPage.tsx): `/preschool/contact/`

## Where to edit

| Change                                                    | File                                                        |
| --------------------------------------------------------- | ----------------------------------------------------------- |
| Address, phone, email, hours, social links, tour form URL | [config/program.ts](config/program.ts)                      |
| Staff names, roles, portraits, bios                       | `team` export in [config/program.ts](config/program.ts)     |
| Section menu labels and order                             | `preschoolRoutes` in [config/program.ts](config/program.ts) |
| Page banner title, eyebrow, intro and image               | The page component's `PreschoolPage` props                  |
| One page's layout and copy                                | `pages/<PageName>/<PageName>.tsx`                           |
| Shared sections, cards, buttons, menu and contact block   | [components/](components/) and `styles/preschool.css`       |

Shared facts belong in `config/program.ts`; do not copy phone numbers or addresses into individual pages. Source copy and the mapping from the old preschool URLs are recorded in [docs/preschool/source-content.md](../../docs/preschool/source-content.md), and the last validation run is recorded in [docs/validation/preschool/](../../docs/validation/preschool/README.md).

## Content sources and assets

- Images and PDFs are local under `public/assets/preschool/`. The handbook (8 MB), calendar image, newsletter samples and family-resource PDFs were downloaded from the old site so nothing depends on it after retirement.
- The tour page embeds the preschool's live MinistryForms endpoint, and the reviews page embeds the `victorypreschoolreviews.com` widget. Both are third-party dependencies; update `tourEmbedUrl` or `reviewsEmbedUrl` if the accounts change.
- Tuition, hours and staff details were captured in December 2026 and need periodic review with the director.
- The old site's reviews were an embedded widget, not empty, so `/preschool/reviews/` mirrors the widget and adds three quoted reviews as a fallback. A dated copy of the widget's text is kept in [docs/preschool/reviews-snapshot.md](../../docs/preschool/reviews-snapshot.md) for search indexing and for content that survives if the review provider goes away.
- Duplicate or placeholder source pages (`/parenting-resources/`, `/newsletter/`, `/explore/`, `/tithe/`, `/pay-fees-online/`, `/mornings-with-mommy/`, `/what-we-believe/`, `/sermons/*`) are intentionally not mirrored. The reasons are listed in [the source-content disposition table](../../docs/preschool/source-content.md#full-source-sitemap-and-mirror-disposition).
- Contact: the working address is `director@victorypreschool.org` (the old visible text said `director@victorylutheran.org`, but every mailto used the preschool domain). Both are kept in `config/program.ts` as `email` and `churchEmail`.

## Editing rules

The section must look like part of victorylutheran.org, not like a separate template. Every page starts with `PreschoolPage`, which renders the church-style banner, the section subnav, the page body and the shared contact block. Build the body from `PreschoolSection`, `PreschoolGrid`, `PreschoolCard`, `PreschoolSplit` and `PreschoolActions`; see [components/README.md](components/README.md).

- Do not use `tw:` Tailwind utilities or add page-specific stylesheets. Shared presentation lives in `styles/preschool.css`.
- Alternate white and gray section tones (`tone="gray"`); use `tone="blue"` sparingly.
- Buttons come from `@/components/content/CallToAction`, which renders the church `.button` style.
- Import facts and image paths from `config/program.ts`; never retype contact details.
- Keep photos and PDFs local under `public/assets/preschool/`. Do not link to victorypreschool.org for content.
- Check changes at desktop and 390px mobile widths; the section has no horizontal overflow at either size.
