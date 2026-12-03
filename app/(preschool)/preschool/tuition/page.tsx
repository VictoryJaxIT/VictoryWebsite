/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/preschool/pages/PreschoolTuitionPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";

export { PreschoolTuitionPage as default } from "@/features/preschool/pages/PreschoolTuitionPage";

export const metadata: Metadata = {
  title: "Tuition Rates",
  description:
    "Florida VPK is free for eligible 4-year-olds. 2K and 3K preschool rates start at $90/week.",
};
