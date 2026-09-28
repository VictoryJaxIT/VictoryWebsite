/**
 * @edit-guide
 * Page composition for / (feature: home). Edit this page here; page-only children belong in components/<ComponentName>/ beside it. Captured body data comes through lib/content/pages.ts; do not edit generated JSON casually.
 */
import { getPublicPage } from "@/lib/content/pages";
import { PageContent } from "@/components/content/PageContent";
import { HeroSlideshow } from "./components/HeroSlideshow";

export function HomePage() {
  const page = getPublicPage("/")!;
  // Replace only the imported hero; the rest of the captured homepage remains in order.
  const body =
    page.blocks[0]?.type === "hero" ? page.blocks.slice(1) : page.blocks;
  return (
    <main id="content" className="reference-page homepage">
      <HeroSlideshow />
      <PageContent nodes={body} />
    </main>
  );
}
