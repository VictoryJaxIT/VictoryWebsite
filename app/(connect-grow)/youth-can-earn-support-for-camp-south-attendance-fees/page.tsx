/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/connect-grow/pages/YouthCanEarnSupportForCampSouthAttendanceFeesPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { YouthCanEarnSupportForCampSouthAttendanceFeesPage as default } from "@/features/connect-grow/pages/YouthCanEarnSupportForCampSouthAttendanceFeesPage";

const page = getPublicPage(
  "/youth-can-earn-support-for-camp-south-attendance-fees/",
)!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
