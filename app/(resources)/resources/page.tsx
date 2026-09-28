/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/resources/pages/ResourcesPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { ResourcesPage as default } from "@/features/resources/pages/ResourcesPage";

const page = getPublicPage("/resources/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
