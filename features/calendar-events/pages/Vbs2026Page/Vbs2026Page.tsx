/**
 * @edit-guide
 * Page composition for /vbs-2026/ (feature: calendar-events). Edit this page here; page-only children belong in components/<ComponentName>/ beside it. Captured body data comes through lib/content/pages.ts; do not edit generated JSON casually.
 */
import { getPublicPage } from "@/lib/content/pages";
import { MigratedPage } from "@/components/content/MigratedPage";

export function Vbs2026Page() {
  const page = getPublicPage("/vbs-2026/")!;
  return <MigratedPage page={page} />;
}
