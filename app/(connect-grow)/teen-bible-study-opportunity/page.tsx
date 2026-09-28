/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/connect-grow/pages/TeenBibleStudyOpportunityPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { TeenBibleStudyOpportunityPage as default } from "@/features/connect-grow/pages/TeenBibleStudyOpportunityPage";

const page = getPublicPage("/teen-bible-study-opportunity/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
