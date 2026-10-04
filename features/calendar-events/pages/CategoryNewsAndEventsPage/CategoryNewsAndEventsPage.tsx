/** @edit-guide /category/news-and-events/ composition. Page copy lives in config/content.ts; shared TSX/Tailwind presentation lives in components/content/EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function CategoryNewsAndEventsPage() {
  return (
    <EditorialPage
      route="/category/news-and-events/"
      title="News and Events Archives"
      sections={sections}
      contact={false}
    />
  );
}
