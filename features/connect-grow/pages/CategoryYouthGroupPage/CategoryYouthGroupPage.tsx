/** @edit-guide /category/youth-group/ composition. Page copy lives in config/content.ts; shared TSX/Tailwind presentation lives in components/content/EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function CategoryYouthGroupPage() {
  return (
    <EditorialPage
      route="/category/youth-group/"
      title="Youth Group Archives"
      sections={sections}
      contact={false}
    />
  );
}
