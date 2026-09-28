/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/worship/pages/CategoryWorshipSeriesPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { CategoryWorshipSeriesPage as default } from "@/features/worship/pages/CategoryWorshipSeriesPage";

const page = getPublicPage("/category/worship-series/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
