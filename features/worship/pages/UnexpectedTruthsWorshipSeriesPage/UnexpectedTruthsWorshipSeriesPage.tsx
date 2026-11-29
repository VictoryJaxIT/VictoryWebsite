/** @edit-guide /unexpected-truths-worship-series/ composition. Copy lives in config/content.ts; shared TSX/Tailwind layout lives in EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function UnexpectedTruthsWorshipSeriesPage() {
  return (
    <EditorialPage
      route="/unexpected-truths-worship-series/"
      title="Unexpected Truths"
      sections={sections}
      contact={true}
    />
  );
}
