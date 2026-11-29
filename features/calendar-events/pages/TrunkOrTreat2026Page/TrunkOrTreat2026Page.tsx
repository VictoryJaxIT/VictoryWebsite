/** @edit-guide /trunk-or-treat-2026/ composition. Page copy lives in config/content.ts; shared TSX/Tailwind presentation lives in components/content/EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function TrunkOrTreat2026Page() {
  return (
    <EditorialPage
      route="/trunk-or-treat-2026/"
      title="Trunk or Treat 2026"
      sections={sections}
      contact={true}
    />
  );
}
