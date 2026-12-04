/**
 * @edit-guide
 * Page composition for /start/ (feature: new-here). Edit this page here; page-only children belong in components/<ComponentName>/ beside it. Captured body data comes through lib/content/pages.ts; do not edit generated JSON casually.
 */
import { getPublicPage } from "@/lib/content/pages";
import { MigratedPage } from "@/components/content/MigratedPage";

export function StartHerePage() {
  const page = getPublicPage("/start/")!;
  return <MigratedPage page={page} />;
}
