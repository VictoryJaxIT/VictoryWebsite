/** @edit-guide /category/worship-series/ composition. Copy lives in config/content.ts; shared TSX/Tailwind layout lives in EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function CategoryWorshipSeriesPage() {
  return (
    <EditorialPage
      route="/category/worship-series/"
      title="Worship Series Archives"
      sections={sections}
      contact={false}
    />
  );
}
