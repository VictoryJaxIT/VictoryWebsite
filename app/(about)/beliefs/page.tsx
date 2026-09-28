/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/about/pages/BeliefsPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { BeliefsPage as default } from "@/features/about/pages/BeliefsPage";

const page = getPublicPage("/beliefs/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
