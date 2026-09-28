/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/calendar-events/pages/VictoryGolfTournament2026Page/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { VictoryGolfTournament2026Page as default } from "@/features/calendar-events/pages/VictoryGolfTournament2026Page";

const page = getPublicPage("/victory-golf-tournament-2026/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
