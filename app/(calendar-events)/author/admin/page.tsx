/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/calendar-events/pages/AuthorAdminPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { AuthorAdminPage as default } from "@/features/calendar-events/pages/AuthorAdminPage";

const page = getPublicPage("/author/admin/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
