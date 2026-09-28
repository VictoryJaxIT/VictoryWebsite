/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/calendar-events/pages/TrunkOrTreat2026Page/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { TrunkOrTreat2026Page as default } from "@/features/calendar-events/pages/TrunkOrTreat2026Page";

const page = getPublicPage("/trunk-or-treat-2026/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
