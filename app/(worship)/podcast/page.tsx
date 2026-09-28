/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/worship/pages/PodcastPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { PodcastPage as default } from "@/features/worship/pages/PodcastPage";

const page = getPublicPage("/podcast/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
