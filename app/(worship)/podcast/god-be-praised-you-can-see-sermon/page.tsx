/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/worship/pages/PodcastGodBePraisedYouCanSeeSermonPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { PodcastGodBePraisedYouCanSeeSermonPage as default } from "@/features/worship/pages/PodcastGodBePraisedYouCanSeeSermonPage";

const page = getPublicPage("/podcast/god-be-praised-you-can-see-sermon/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
