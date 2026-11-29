/** @edit-guide /worship-series-what-makes-christians-different/ composition. Copy lives in config/content.ts; shared TSX/Tailwind layout lives in EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function WorshipSeriesWhatMakesChristiansDifferentPage() {
  return (
    <EditorialPage
      route="/worship-series-what-makes-christians-different/"
      title="What Makes Christians Different"
      sections={sections}
      contact={true}
    />
  );
}
