/**
 * @edit-guide
 * Page composition for /podcast/living-free-in-jesus-free-from-fear/ (feature: worship). Edit this page here; page-only children belong in components/<ComponentName>/ beside it. Captured body data comes through lib/content/pages.ts; do not edit generated JSON casually.
 */
import { getPublicPage } from "@/lib/content/pages";
import { MigratedPage } from "@/components/content/MigratedPage";

export function PodcastLivingFreeInJesusFreeFromFearPage() {
  const page = getPublicPage("/podcast/living-free-in-jesus-free-from-fear/")!;
  return <MigratedPage page={page} />;
}
