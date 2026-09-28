/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/about/pages/ContactPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { ContactPage as default } from "@/features/about/pages/ContactPage";

const page = getPublicPage("/contact/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
