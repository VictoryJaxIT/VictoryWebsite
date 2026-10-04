/** @edit-guide /calendar/ composition. Page copy lives in config/content.ts; shared TSX/Tailwind presentation lives in components/content/EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function CalendarPage() {
  return (
    <EditorialPage
      route="/calendar/"
      title="Calendar and Events"
      sections={sections}
      contact={true}
    />
  );
}
