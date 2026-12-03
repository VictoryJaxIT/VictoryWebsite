/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/preschool/pages/PreschoolCalendarPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";

export { PreschoolCalendarPage as default } from "@/features/preschool/pages/PreschoolCalendarPage";

export const metadata: Metadata = {
  title: "School Calendar",
  description:
    "The 2025–2026 school-year calendar for Victory Lutheran Preschool in Jacksonville, FL.",
};
