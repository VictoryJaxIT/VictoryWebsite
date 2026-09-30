# Next Steps

`pages/NextStepsPage/NextStepsPage.tsx` owns `/next/` and the section order. Each component has its own folder under `components/`.

- NextStepsIntro: short introduction without a repeated navigation row.
- GroupsSection: life groups and free classes, linking to `/connect/`.
- ServiceSection: stewardship guidance, calendar opportunities and the original external WELS service quiz.
- MembershipSection: introductory class guidance, `/starting-point/` and a compact contact prompt.
- NextStepSection: shared two-column layout for this feature using the site-wide Tailwind primitives.

Copy is condensed from the existing public page, with its local photos and destinations retained. Edit each section's TSX for content/actions; edit `config/pageHeroes.ts` for the hero image. Keep `whatToExpect`, `NSGroupsAndClasses`, `NSServiceAndGiving` and `NSMembership` for existing inbound links. The reference snapshot remains in `content/generated/pages.json` and is not rendered on this page.
