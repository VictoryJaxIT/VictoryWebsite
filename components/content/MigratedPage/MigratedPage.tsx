/**
 * @edit-guide
 * Shared baseline main landmark, fallback heading and content assembly. Feature pages own their composition; edit this frame only for cross-page changes.
 */
import type { PublicPage } from "@/types/content";
import { PageContent } from "@/components/content/PageContent";
import { PageHero } from "@/components/content/PageHero";
import { pageHeroes } from "@/config/pageHeroes";

export function MigratedPage({
  page,
  homepage = false,
}: {
  page: PublicPage;
  homepage?: boolean;
}) {
  const capturedHero =
    page.blocks[0]?.type === "hero" ? page.blocks[0] : undefined;
  const hero = pageHeroes[page.route];
  return (
    <main
      id="content"
      className={
        (homepage ? "reference-page homepage " : "reference-page ") +
        "tw:[&>.content-section:not(.boxed)]:max-w-victory tw:[&>.content-section:not(.boxed)]:m-auto tw:[&>.content-section:not(.boxed)]:py-10 tw:[&>.content-section:not(.boxed)]:px-5 tw:[&>.block-content]:max-w-victory tw:[&>.block-content]:m-auto tw:[&>.block-content]:py-[35px] tw:[&>.block-content]:px-5 tw:max-md:[&>.content-section:not(.hero)]:px-4 tw:max-md:[&_.content-section]:basis-auto"
      }
    >
      {!homepage && (
        <PageHero
          title={hero?.title || page.title}
          image={hero?.image}
          id={capturedHero?.anchor}
        />
      )}
      <PageContent
        nodes={!homepage && capturedHero ? page.blocks.slice(1) : page.blocks}
      />
    </main>
  );
}
