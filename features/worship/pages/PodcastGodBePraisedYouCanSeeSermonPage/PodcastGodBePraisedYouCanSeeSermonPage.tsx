/** @edit-guide /podcast/god-be-praised-you-can-see-sermon/ composition. Copy lives in config/content.ts; shared TSX/Tailwind layout lives in EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function PodcastGodBePraisedYouCanSeeSermonPage() {
  return (
    <EditorialPage
      route="/podcast/god-be-praised-you-can-see-sermon/"
      title="God Be Praised You Can See - Sermon"
      sections={sections}
      contact={true}
    />
  );
}
