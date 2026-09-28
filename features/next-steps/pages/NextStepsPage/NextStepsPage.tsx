/**
 * @edit-guide
 * Page composition for /next/ (feature: next-steps). Edit this page here; page-only children belong in components/<ComponentName>/ beside it. Captured body data comes through lib/content/pages.ts; do not edit generated JSON casually.
 */
import { getPublicPage } from "@/lib/content/pages";
import { MigratedPage } from "@/components/content/MigratedPage";

export function NextStepsPage() {
  const page = getPublicPage("/next/")!;
  return <MigratedPage page={page} />;
}
