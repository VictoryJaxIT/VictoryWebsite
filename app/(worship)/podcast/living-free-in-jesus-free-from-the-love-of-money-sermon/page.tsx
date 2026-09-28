/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/worship/pages/PodcastLivingFreeInJesusFreeFromTheLoveOfMoneySermonPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { PodcastLivingFreeInJesusFreeFromTheLoveOfMoneySermonPage as default } from "@/features/worship/pages/PodcastLivingFreeInJesusFreeFromTheLoveOfMoneySermonPage";

const page = getPublicPage(
  "/podcast/living-free-in-jesus-free-from-the-love-of-money-sermon/",
)!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
