/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/calendar-events/pages/VictoryBeachCleanupPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { VictoryBeachCleanupPage as default } from "@/features/calendar-events/pages/VictoryBeachCleanupPage";

const page = getPublicPage("/victory-beach-cleanup/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
