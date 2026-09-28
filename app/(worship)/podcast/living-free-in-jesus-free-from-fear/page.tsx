/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/worship/pages/PodcastLivingFreeInJesusFreeFromFearPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { PodcastLivingFreeInJesusFreeFromFearPage as default } from "@/features/worship/pages/PodcastLivingFreeInJesusFreeFromFearPage";

const page = getPublicPage("/podcast/living-free-in-jesus-free-from-fear/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
