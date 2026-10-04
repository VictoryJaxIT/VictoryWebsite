/** @edit-guide /podcast/living-free-in-jesus-free-from-fear/ composition. Copy lives in config/content.ts; shared TSX/Tailwind layout lives in EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function PodcastLivingFreeInJesusFreeFromFearPage() {
  return (
    <EditorialPage
      route="/podcast/living-free-in-jesus-free-from-fear/"
      title="Living Free in Jesus: Free from Fear - Sermon"
      sections={sections}
      contact={true}
    />
  );
}
