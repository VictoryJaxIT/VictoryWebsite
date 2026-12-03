/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/preschool/pages/PreschoolCurriculumPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";

export { PreschoolCurriculumPage as default } from "@/features/preschool/pages/PreschoolCurriculumPage";

export const metadata: Metadata = {
  title: "Curriculum",
  description:
    "Victory Preschool VPK uses the WEE Learn curriculum. The 3-year-old program is based on HighScope.",
};
