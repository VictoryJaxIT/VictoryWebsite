/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/worship/pages/PodcastDontDoubtTheLordIsAmongUsSermonPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { PodcastDontDoubtTheLordIsAmongUsSermonPage as default } from "@/features/worship/pages/PodcastDontDoubtTheLordIsAmongUsSermonPage";

const page = getPublicPage("/podcast/dont-doubt-the-lord-is-among-us-sermon/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
