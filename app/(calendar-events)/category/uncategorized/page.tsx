/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/calendar-events/pages/CategoryUncategorizedPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { CategoryUncategorizedPage as default } from "@/features/calendar-events/pages/CategoryUncategorizedPage";

const page = getPublicPage("/category/uncategorized/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
