/** @edit-guide /communion-questions/ composition. Copy lives in config/content.ts; shared TSX/Tailwind layout lives in EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function CommunionQuestionsPage() {
  return (
    <EditorialPage
      route="/communion-questions/"
      title="Questions for Communion Preparation"
      sections={sections}
      contact={true}
    />
  );
}
