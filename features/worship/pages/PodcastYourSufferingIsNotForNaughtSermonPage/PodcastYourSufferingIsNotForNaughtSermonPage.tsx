/** @edit-guide /podcast/your-suffering-is-not-for-naught-sermon/ composition. Copy lives in config/content.ts; shared TSX/Tailwind layout lives in EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function PodcastYourSufferingIsNotForNaughtSermonPage() {
  return (
    <EditorialPage
      route="/podcast/your-suffering-is-not-for-naught-sermon/"
      title="Your Suffering Is Not for Naught"
      sections={sections}
      contact={true}
    />
  );
}
