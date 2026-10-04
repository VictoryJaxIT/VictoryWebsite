/** @edit-guide /staff/ composition. Page copy lives in config/content.ts; shared TSX/Tailwind presentation lives in components/content/EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function StaffPage() {
  return (
    <EditorialPage
      route="/staff/"
      title="Our Staff"
      sections={sections}
      contact={true}
    />
  );
}
