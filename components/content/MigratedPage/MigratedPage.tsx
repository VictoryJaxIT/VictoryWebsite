/**
 * @edit-guide
 * Shared baseline main landmark, fallback heading and content assembly. Feature pages own their composition; edit this frame only for cross-page changes.
 */
import type { PublicPage } from "@/types/content";
import { PageContent } from "@/components/content/PageContent";
import { PageHeader } from "@/components/content/PageHeader";

export function MigratedPage({
  page,
  homepage = false,
}: {
  page: PublicPage;
  homepage?: boolean;
}) {
  // Route slug scopes per-page corrections without changing captured keys.
  const slug = page.route
    .replace(/^\/+|\/+$/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .toLowerCase();
  const className = [
    "reference-page",
    homepage ? "homepage" : "",
    slug ? `route-${slug}` : "",
  ]
    .filter(Boolean)
    .join(" ");
  return (
    <main id="content" className={className}>
      {!homepage && page.blocks[0]?.type !== "hero" && (
        <PageHeader title={page.title} />
      )}
      <PageContent nodes={page.blocks} />
    </main>
  );
}
