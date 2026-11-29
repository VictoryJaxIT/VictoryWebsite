/**
 * @edit-guide
 * Page composition for /calendar/ (feature: calendar-events). Edit this page here; page-only children belong in components/<ComponentName>/ beside it. Captured body data comes through lib/content/pages.ts; do not edit generated JSON casually.
 */
import { getPublicPage } from "@/lib/content/pages";
import { MigratedPage } from "@/components/content/MigratedPage";

export function CalendarPage() {
  const page = getPublicPage("/calendar/")!;
  return <MigratedPage page={page} />;
}
