/** @edit-guide /author/admin/page/2/ composition. Page copy lives in config/content.ts; shared TSX/Tailwind presentation lives in components/content/EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function AuthorArchivePageTwo() {
  return (
    <EditorialPage
      route="/author/admin/page/2/"
      title="admin, Author at Victory Lutheran Church - Page 2 of 2"
      sections={sections}
      contact={false}
    />
  );
}
