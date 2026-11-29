/** @edit-guide /author/admin/ composition. Page copy lives in config/content.ts; shared TSX/Tailwind presentation lives in components/content/EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function AuthorAdminPage() {
  return (
    <EditorialPage
      route="/author/admin/"
      title="admin, Author at Victory Lutheran Church"
      sections={sections}
      contact={false}
    />
  );
}
