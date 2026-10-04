/** @edit-guide /victory-golf-tournament-2026/ composition. Page copy lives in config/content.ts; shared TSX/Tailwind presentation lives in components/content/EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function VictoryGolfTournament2026Page() {
  return (
    <EditorialPage
      route="/victory-golf-tournament-2026/"
      title="Victory Golf Tournament 2026"
      sections={sections}
      contact={true}
    />
  );
}
