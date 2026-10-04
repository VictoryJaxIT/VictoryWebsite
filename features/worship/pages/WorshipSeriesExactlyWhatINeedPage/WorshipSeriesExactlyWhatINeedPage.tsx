/** @edit-guide /worship-series-exactly-what-i-need/ composition. Copy lives in config/content.ts; shared TSX/Tailwind layout lives in EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function WorshipSeriesExactlyWhatINeedPage() {
  return (
    <EditorialPage
      route="/worship-series-exactly-what-i-need/"
      title="Exactly What I Need"
      sections={sections}
      contact={true}
    />
  );
}
