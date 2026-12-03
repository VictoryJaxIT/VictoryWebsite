/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/preschool/pages/PreschoolTeamPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";

export { PreschoolTeamPage as default } from "@/features/preschool/pages/PreschoolTeamPage";

export const metadata: Metadata = {
  title: "Meet Our Team",
  description:
    "Meet the 2026-2027 lead teachers and ministry team at Victory Lutheran Preschool in Jacksonville, Florida.",
};
