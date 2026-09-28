/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/connect-grow/pages/MorningsWithMommyPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { MorningsWithMommyPage as default } from "@/features/connect-grow/pages/MorningsWithMommyPage";

const page = getPublicPage("/mwm/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
