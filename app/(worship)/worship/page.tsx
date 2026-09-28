/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/worship/pages/WorshipPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { WorshipPage as default } from "@/features/worship/pages/WorshipPage";

const page = getPublicPage("/worship/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
