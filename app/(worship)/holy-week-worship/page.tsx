/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/worship/pages/HolyWeekWorshipPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { HolyWeekWorshipPage as default } from "@/features/worship/pages/HolyWeekWorshipPage";

const page = getPublicPage("/holy-week-worship/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
