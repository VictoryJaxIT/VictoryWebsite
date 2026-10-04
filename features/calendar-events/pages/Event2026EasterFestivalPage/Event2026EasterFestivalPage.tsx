/** @edit-guide /2026-easter-festival/ composition. Page copy lives in config/content.ts; shared TSX/Tailwind presentation lives in components/content/EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function Event2026EasterFestivalPage() {
  return (
    <EditorialPage
      route="/2026-easter-festival/"
      title="2026 Easter Festival"
      sections={sections}
      contact={true}
    />
  );
}
