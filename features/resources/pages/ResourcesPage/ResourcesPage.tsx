/** @edit-guide /resources/ composition. Copy lives in config/content.ts; shared TSX/Tailwind layout lives in EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function ResourcesPage() {
  return (
    <EditorialPage
      route="/resources/"
      title="Resources"
      sections={sections}
      contact={true}
    />
  );
}
