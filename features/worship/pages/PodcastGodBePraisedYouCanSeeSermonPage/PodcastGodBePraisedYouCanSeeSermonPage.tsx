/**
 * @edit-guide
 * Page composition for /podcast/god-be-praised-you-can-see-sermon/ (feature: worship). Edit this page here; page-only children belong in components/<ComponentName>/ beside it. Captured body data comes through lib/content/pages.ts; do not edit generated JSON casually.
 */
import { getPublicPage } from "@/lib/content/pages";
import { MigratedPage } from "@/components/content/MigratedPage";

export function PodcastGodBePraisedYouCanSeeSermonPage() {
  const page = getPublicPage("/podcast/god-be-praised-you-can-see-sermon/")!;
  return <MigratedPage page={page} />;
}
