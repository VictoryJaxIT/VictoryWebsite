/** @edit-guide /worship-series-living-free-in-jesus/ composition. Copy lives in config/content.ts; shared TSX/Tailwind layout lives in EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function WorshipSeriesLivingFreeInJesusPage() {
  return (
    <EditorialPage
      route="/worship-series-living-free-in-jesus/"
      title="Living Free in Jesus"
      sections={sections}
      contact={true}
    />
  );
}
