/**
 * @edit-guide
 * Page composition for /unexpected-truths-worship-series/ (feature: worship). Edit this page here; page-only children belong in components/<ComponentName>/ beside it. Captured body data comes through lib/content/pages.ts; do not edit generated JSON casually.
 */
import { getPublicPage } from "@/lib/content/pages";
import { MigratedPage } from "@/components/content/MigratedPage";

export function UnexpectedTruthsWorshipSeriesPage() {
  const page = getPublicPage("/unexpected-truths-worship-series/")!;
  return <MigratedPage page={page} />;
}
