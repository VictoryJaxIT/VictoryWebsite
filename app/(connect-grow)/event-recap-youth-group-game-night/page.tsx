/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/connect-grow/pages/EventRecapYouthGroupGameNightPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { EventRecapYouthGroupGameNightPage as default } from "@/features/connect-grow/pages/EventRecapYouthGroupGameNightPage";

const page = getPublicPage("/event-recap-youth-group-game-night/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
