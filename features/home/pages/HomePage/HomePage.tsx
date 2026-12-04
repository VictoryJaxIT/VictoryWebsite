/** @edit-guide Homepage: public slideshow replaces only the captured hero; the original body remains unchanged. */
import { getPublicPage } from "@/lib/content/pages";
import { PageContent } from "@/components/content/PageContent";
import { HeroSlideshow } from "./components/HeroSlideshow";

export function HomePage() {
  const page = getPublicPage("/")!;
  const body =
    page.blocks[0]?.type === "hero" ? page.blocks.slice(1) : page.blocks;
  return (
    <main id="content" className="reference-page homepage">
      <HeroSlideshow />
      <PageContent nodes={body} />
    </main>
  );
}
