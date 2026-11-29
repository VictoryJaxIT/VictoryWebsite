/** @edit-guide /podcast/living-free-in-jesus-free-from-self-will-sermon/ composition. Copy lives in config/content.ts; shared TSX/Tailwind layout lives in EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function PodcastLivingFreeInJesusFreeFromSelfWillSermonPage() {
  return (
    <EditorialPage
      route="/podcast/living-free-in-jesus-free-from-self-will-sermon/"
      title="Living Free in Jesus: Free from Self-Will"
      sections={sections}
      contact={true}
    />
  );
}
