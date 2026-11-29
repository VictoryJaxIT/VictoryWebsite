/** @edit-guide /category/uncategorized/ composition. Page copy lives in config/content.ts; shared TSX/Tailwind presentation lives in components/content/EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function CategoryUncategorizedPage() {
  return (
    <EditorialPage
      route="/category/uncategorized/"
      title="Uncategorized Archives"
      sections={sections}
      contact={false}
    />
  );
}
