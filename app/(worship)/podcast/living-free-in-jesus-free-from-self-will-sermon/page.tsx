/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/worship/pages/PodcastLivingFreeInJesusFreeFromSelfWillSermonPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { PodcastLivingFreeInJesusFreeFromSelfWillSermonPage as default } from "@/features/worship/pages/PodcastLivingFreeInJesusFreeFromSelfWillSermonPage";

const page = getPublicPage(
  "/podcast/living-free-in-jesus-free-from-self-will-sermon/",
)!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
