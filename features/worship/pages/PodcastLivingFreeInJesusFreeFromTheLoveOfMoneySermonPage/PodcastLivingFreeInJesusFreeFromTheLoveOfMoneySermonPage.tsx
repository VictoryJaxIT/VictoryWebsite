/** @edit-guide /podcast/living-free-in-jesus-free-from-the-love-of-money-sermon/ composition. Copy lives in config/content.ts; shared TSX/Tailwind layout lives in EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function PodcastLivingFreeInJesusFreeFromTheLoveOfMoneySermonPage() {
  return (
    <EditorialPage
      route="/podcast/living-free-in-jesus-free-from-the-love-of-money-sermon/"
      title="Living Free in Jesus: Free from the Love of Money"
      sections={sections}
      contact={true}
    />
  );
}
