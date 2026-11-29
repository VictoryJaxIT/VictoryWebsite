/**
 * @edit-guide
 * Page composition for /teen-bible-study-opportunity/ (feature: connect-grow). Edit this page here; page-only children belong in components/<ComponentName>/ beside it. Captured body data comes through lib/content/pages.ts; do not edit generated JSON casually.
 */
import { getPublicPage } from "@/lib/content/pages";
import { MigratedPage } from "@/components/content/MigratedPage";

export function TeenBibleStudyOpportunityPage() {
  const page = getPublicPage("/teen-bible-study-opportunity/")!;
  return <MigratedPage page={page} />;
}
