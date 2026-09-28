/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/worship/pages/WorshipSeriesLivingFreeInJesusPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { WorshipSeriesLivingFreeInJesusPage as default } from "@/features/worship/pages/WorshipSeriesLivingFreeInJesusPage";

const page = getPublicPage("/worship-series-living-free-in-jesus/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
