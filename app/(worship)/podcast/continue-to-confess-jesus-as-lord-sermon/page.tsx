/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/worship/pages/PodcastContinueToConfessJesusAsLordSermonPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { PodcastContinueToConfessJesusAsLordSermonPage as default } from "@/features/worship/pages/PodcastContinueToConfessJesusAsLordSermonPage";

const page = getPublicPage(
  "/podcast/continue-to-confess-jesus-as-lord-sermon/",
)!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
