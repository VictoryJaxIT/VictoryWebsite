/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/calendar-events/pages/CategoryNewsAndEventsPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { CategoryNewsAndEventsPage as default } from "@/features/calendar-events/pages/CategoryNewsAndEventsPage";

const page = getPublicPage("/category/news-and-events/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
