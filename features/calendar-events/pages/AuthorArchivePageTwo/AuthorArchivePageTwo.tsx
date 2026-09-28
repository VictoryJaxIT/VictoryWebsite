/**
 * @edit-guide
 * Page composition for /author/admin/page/2/. Edit this public archive here;
 * page-only children belong in components/<ComponentName>/ beside this file.
 * Captured content comes through lib/content/pages.ts.
 */
import { getPublicPage } from "@/lib/content/pages";
import { MigratedPage } from "@/components/content/MigratedPage";

export function AuthorArchivePageTwo() {
  const page = getPublicPage("/author/admin/page/2/")!;
  return <MigratedPage page={page} />;
}
