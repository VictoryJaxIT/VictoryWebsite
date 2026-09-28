/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/worship/pages/PodcastsVictoryLutheranChurchSermonsPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { PodcastsVictoryLutheranChurchSermonsPage as default } from "@/features/worship/pages/PodcastsVictoryLutheranChurchSermonsPage";

const page = getPublicPage("/podcasts/victory-lutheran-church-sermons/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
