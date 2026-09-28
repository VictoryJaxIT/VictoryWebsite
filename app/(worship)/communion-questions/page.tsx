/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/worship/pages/CommunionQuestionsPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { CommunionQuestionsPage as default } from "@/features/worship/pages/CommunionQuestionsPage";

const page = getPublicPage("/communion-questions/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
