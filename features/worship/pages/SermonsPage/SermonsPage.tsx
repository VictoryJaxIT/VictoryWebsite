/**
 * @edit-guide
 * Page composition for /sermons/ (feature: worship). Edit this page here; page-only children belong in components/<ComponentName>/ beside it. Captured body data comes through lib/content/pages.ts; do not edit generated JSON casually.
 */
import { getPublicPage } from "@/lib/content/pages";
import { MigratedPage } from "@/components/content/MigratedPage";

export function SermonsPage() {
  const page = getPublicPage("/sermons/")!;
  return <MigratedPage page={page} />;
}
