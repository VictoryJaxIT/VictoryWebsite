/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/preschool/pages/PreschoolHandbookPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";

export { PreschoolHandbookPage as default } from "@/features/preschool/pages/PreschoolHandbookPage";

export const metadata: Metadata = {
  title: "Preschool Handbook",
  description:
    "The Victory Lutheran Preschool family handbook — daily routines, health and safety policies, tuition, attendance, and how we partner with parents.",
};
