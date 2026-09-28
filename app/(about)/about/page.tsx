/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/about/pages/AboutPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { AboutPage as default } from "@/features/about/pages/AboutPage";

const page = getPublicPage("/about/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
