/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/worship/pages/TheBeginningOfTheEndWorshipSeriesPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { TheBeginningOfTheEndWorshipSeriesPage as default } from "@/features/worship/pages/TheBeginningOfTheEndWorshipSeriesPage";

const page = getPublicPage("/the-beginning-of-the-end-worship-series/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
