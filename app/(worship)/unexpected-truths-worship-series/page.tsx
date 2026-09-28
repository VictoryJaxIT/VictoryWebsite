/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/worship/pages/UnexpectedTruthsWorshipSeriesPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { UnexpectedTruthsWorshipSeriesPage as default } from "@/features/worship/pages/UnexpectedTruthsWorshipSeriesPage";

const page = getPublicPage("/unexpected-truths-worship-series/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
