/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/about/pages/PrivacyPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { PrivacyPage as default } from "@/features/about/pages/PrivacyPage";

const page = getPublicPage("/privacy/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
