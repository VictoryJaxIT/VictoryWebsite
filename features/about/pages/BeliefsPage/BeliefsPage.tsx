/** @edit-guide /beliefs/ composition. Page copy lives in config/content.ts; shared TSX/Tailwind presentation lives in components/content/EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function BeliefsPage() {
  return (
    <EditorialPage
      route="/beliefs/"
      title="What We Believe"
      sections={sections}
      contact={true}
    />
  );
}
