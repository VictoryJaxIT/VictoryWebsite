/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/calendar-events/pages/Event2026EasterFestivalPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { Event2026EasterFestivalPage as default } from "@/features/calendar-events/pages/Event2026EasterFestivalPage";

const page = getPublicPage("/2026-easter-festival/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
