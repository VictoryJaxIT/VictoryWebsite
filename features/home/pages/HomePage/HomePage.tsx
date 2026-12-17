/** @edit-guide Homepage: the staff-edited slideshow replaces only the captured hero; the original body remains unchanged. */
import { getPublicPage } from "@/lib/content/pages";
import { getPublishedContent } from "@/lib/site-content/store";
import { PageContent } from "@/components/content/PageContent";
import { HeroSlideshow } from "./components/HeroSlideshow";

export async function HomePage() {
  const page = getPublicPage("/")!;
  const hero = await getPublishedContent("hero");
  const body =
    page.blocks[0]?.type === "hero" ? page.blocks.slice(1) : page.blocks;
  return (
    <main id="content" className="reference-page homepage">
      {hero.slides.some((slide) => slide.enabled) && (
        <HeroSlideshow content={hero} />
      )}
      <PageContent nodes={body} />
    </main>
  );
}
