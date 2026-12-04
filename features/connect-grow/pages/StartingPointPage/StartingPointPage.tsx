/**
 * @edit-guide
 * Page composition for /starting-point/ (feature: connect-grow). Edit this page here; page-only children belong in components/<ComponentName>/ beside it. Captured body data comes through lib/content/pages.ts; do not edit generated JSON casually.
 */
import { getPublicPage } from "@/lib/content/pages";
import { MigratedPage } from "@/components/content/MigratedPage";

export function StartingPointPage() {
  const page = getPublicPage("/starting-point/")!;
  return <MigratedPage page={page} />;
}
