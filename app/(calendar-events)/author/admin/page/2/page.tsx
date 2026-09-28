/**
 * @edit-guide
 * Public author-archive pagination route, not an administrative endpoint.
 * Edit metadata here and composition in features/calendar-events/pages/AuthorArchivePageTwo/.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { AuthorArchivePageTwo as default } from "@/features/calendar-events/pages/AuthorArchivePageTwo";

const page = getPublicPage("/author/admin/page/2/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
