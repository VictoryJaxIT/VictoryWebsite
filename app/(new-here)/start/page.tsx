/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/new-here/pages/StartHerePage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { StartHerePage as default } from "@/features/new-here/pages/StartHerePage";

const page = getPublicPage("/start/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
