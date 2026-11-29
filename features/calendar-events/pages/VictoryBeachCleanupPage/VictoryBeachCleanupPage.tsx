/** @edit-guide /victory-beach-cleanup/ composition. Page copy lives in config/content.ts; shared TSX/Tailwind presentation lives in components/content/EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function VictoryBeachCleanupPage() {
  return (
    <EditorialPage
      route="/victory-beach-cleanup/"
      title="Victory Beach Cleanup"
      sections={sections}
      contact={true}
    />
  );
}
