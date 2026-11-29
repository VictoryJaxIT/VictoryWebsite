/** @edit-guide /podcast/dont-doubt-the-lord-is-among-us-sermon/ composition. Copy lives in config/content.ts; shared TSX/Tailwind layout lives in EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function PodcastDontDoubtTheLordIsAmongUsSermonPage() {
  return (
    <EditorialPage
      route="/podcast/dont-doubt-the-lord-is-among-us-sermon/"
      title="Don't Doubt that the Lord Is Among Us - Encouraging Sermon | Victory Lutheran Church"
      sections={sections}
      contact={true}
    />
  );
}
