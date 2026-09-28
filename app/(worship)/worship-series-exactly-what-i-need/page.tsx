/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/worship/pages/WorshipSeriesExactlyWhatINeedPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { WorshipSeriesExactlyWhatINeedPage as default } from "@/features/worship/pages/WorshipSeriesExactlyWhatINeedPage";

const page = getPublicPage("/worship-series-exactly-what-i-need/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
