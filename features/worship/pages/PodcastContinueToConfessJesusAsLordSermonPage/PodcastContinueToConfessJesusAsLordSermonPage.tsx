/** @edit-guide /podcast/continue-to-confess-jesus-as-lord-sermon/ composition. Copy lives in config/content.ts; shared TSX/Tailwind layout lives in EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function PodcastContinueToConfessJesusAsLordSermonPage() {
  return (
    <EditorialPage
      route="/podcast/continue-to-confess-jesus-as-lord-sermon/"
      title="Continue to Confess Jesus as Lord - Sermon - Philippians 2"
      sections={sections}
      contact={true}
    />
  );
}
