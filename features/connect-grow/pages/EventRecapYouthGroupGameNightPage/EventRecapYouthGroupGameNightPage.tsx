/** @edit-guide /event-recap-youth-group-game-night/ composition. Page copy lives in config/content.ts; shared TSX/Tailwind presentation lives in components/content/EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function EventRecapYouthGroupGameNightPage() {
  return (
    <EditorialPage
      route="/event-recap-youth-group-game-night/"
      title="Event Recap \u2014 Youth Group Game Night"
      sections={sections}
      contact={false}
    />
  );
}
