/** @edit-guide /youth-can-earn-support-for-camp-south-attendance-fees/ composition. Copy lives in config/content.ts; shared TSX/Tailwind layout lives in EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function YouthCanEarnSupportForCampSouthAttendanceFeesPage() {
  return (
    <EditorialPage
      route="/youth-can-earn-support-for-camp-south-attendance-fees/"
      title="Youth Can Earn Support for Camp South Attendance Fees!"
      sections={sections}
      contact={true}
    />
  );
}
