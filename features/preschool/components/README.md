# Preschool shared components

Every `/preschool/` page is framed by church-native components so the section reads as part of
victorylutheran.org, not a separate template. Import them from this folder; do not restyle the page
with Tailwind or add page-level CSS.

| Component          | Use                                                                            |
| ------------------ | ------------------------------------------------------------------------------ |
| `PreschoolPage`    | Page frame: banner with title, section nav, page body and contact block.       |
| `PreschoolSection` | White, gray or blue band with optional eyebrow, heading and intro.             |
| `PreschoolGrid`    | Two- or three-column layout for cards or text blocks.                          |
| `PreschoolCard`    | Card with optional photo, title, body copy and one button.                     |
| `PreschoolSplit`   | Two-column photo and copy block; `reverse` puts the photo on the right.        |
| `PreschoolActions` | Row of `CallToAction` buttons.                                                 |
| `PreschoolSubnav`  | Section navigation under the banner. Rendered by `PreschoolPage`.              |
| `PreschoolContact` | Address, phone, email and tour action. Rendered by `PreschoolPage` by default. |

Facts (hours, tuition, address, phone, email, staff, images) live in
[`../config/program.ts`](../config/program.ts). Import them; never retype them in a page.

Rules:

- Page copy belongs in the page component. Keep the wording from the existing page unless it is
  wrong; this is a presentation change, not a rewrite.
- Photos and PDFs are local under `public/assets/preschool/`. Do not link to victorypreschool.org.
  Third-party links that are already live (review widget, MinistryForms tour form, WELS, HighScope,
  the state VPK portal) stay as they are.
- Alternate section tones (white, gray) and use one `PreschoolPage` per route. The overview page may
  pass `contact={false}` when it supplies its own closing block.
- Buttons come from `@/components/content/CallToAction`, which renders the church button style.
