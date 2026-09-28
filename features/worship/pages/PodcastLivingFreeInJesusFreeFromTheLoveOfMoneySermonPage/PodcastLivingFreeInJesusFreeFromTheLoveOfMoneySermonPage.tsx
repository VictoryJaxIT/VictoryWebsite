/**
 * @edit-guide
 * Page composition for undefined (feature: worship). Edit this page here; page-only children belong in components/<ComponentName>/ beside it. Captured body data comes through lib/content/pages.ts; do not edit generated JSON casually.
 */
import { getPublicPage } from "@/lib/content/pages";
import { MigratedPage } from "@/components/content/MigratedPage";

export function PodcastLivingFreeInJesusFreeFromTheLoveOfMoneySermonPage() {
  const page = getPublicPage(
    "/podcast/living-free-in-jesus-free-from-the-love-of-money-sermon/",
  )!;
  return <MigratedPage page={page} />;
}
