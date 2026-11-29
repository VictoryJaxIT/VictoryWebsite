/** @edit-guide /vbs-2026/ composition. Page copy lives in config/content.ts; shared TSX/Tailwind presentation lives in components/content/EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function Vbs2026Page() {
  return (
    <EditorialPage
      route="/vbs-2026/"
      title="2026 Vacation Bible School"
      sections={sections}
      contact={true}
    />
  );
}
