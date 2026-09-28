/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/connect-grow/pages/BibleStudiesPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { BibleStudiesPage as default } from "@/features/connect-grow/pages/BibleStudiesPage";

const page = getPublicPage("/study/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
