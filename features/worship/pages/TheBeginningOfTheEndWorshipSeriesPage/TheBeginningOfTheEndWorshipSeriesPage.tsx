/**
 * @edit-guide
 * Page composition for /the-beginning-of-the-end-worship-series/ (feature: worship). Edit this page here; page-only children belong in components/<ComponentName>/ beside it. Captured body data comes through lib/content/pages.ts; do not edit generated JSON casually.
 */
import { getPublicPage } from "@/lib/content/pages";
import { MigratedPage } from "@/components/content/MigratedPage";

export function TheBeginningOfTheEndWorshipSeriesPage() {
  const page = getPublicPage("/the-beginning-of-the-end-worship-series/")!;
  return <MigratedPage page={page} />;
}
