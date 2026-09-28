/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/worship/pages/PodcastYourSufferingIsNotForNaughtSermonPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { PodcastYourSufferingIsNotForNaughtSermonPage as default } from "@/features/worship/pages/PodcastYourSufferingIsNotForNaughtSermonPage";

const page = getPublicPage(
  "/podcast/your-suffering-is-not-for-naught-sermon/",
)!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
