/**
 * @edit-guide
 * Page composition for /holy-week-worship/ (feature: worship). Edit this page here; page-only children belong in components/<ComponentName>/ beside it. Captured body data comes through lib/content/pages.ts; do not edit generated JSON casually.
 */
import { getPublicPage } from "@/lib/content/pages";
import { MigratedPage } from "@/components/content/MigratedPage";

export function HolyWeekWorshipPage() {
  const page = getPublicPage("/holy-week-worship/")!;
  return <MigratedPage page={page} />;
}
