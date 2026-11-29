/** @edit-guide /podcast/living-free-in-jesus-free-from-loneliness-sermon/ composition. Copy lives in config/content.ts; shared TSX/Tailwind layout lives in EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function PodcastLivingFreeInJesusFreeFromLonelinessSermonPage() {
  return (
    <EditorialPage
      route="/podcast/living-free-in-jesus-free-from-loneliness-sermon/"
      title="Living Free in Jesus: Free from Loneliness"
      sections={sections}
      contact={true}
    />
  );
}
