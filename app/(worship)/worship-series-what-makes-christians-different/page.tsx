/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/worship/pages/WorshipSeriesWhatMakesChristiansDifferentPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { WorshipSeriesWhatMakesChristiansDifferentPage as default } from "@/features/worship/pages/WorshipSeriesWhatMakesChristiansDifferentPage";

const page = getPublicPage("/worship-series-what-makes-christians-different/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
