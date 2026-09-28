/**
 * @edit-guide
 * Page composition for /2026-easter-festival/ (feature: calendar-events). Edit this page here; page-only children belong in components/<ComponentName>/ beside it. Captured body data comes through lib/content/pages.ts; do not edit generated JSON casually.
 */
import { getPublicPage } from "@/lib/content/pages";
import { MigratedPage } from "@/components/content/MigratedPage";

export function Event2026EasterFestivalPage() {
  const page = getPublicPage("/2026-easter-festival/")!;
  return <MigratedPage page={page} />;
}
