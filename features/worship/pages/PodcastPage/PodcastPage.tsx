/** @edit-guide Sermon library alias. All three routes share content in features/worship/config/sermonLibrary.ts. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "@/features/worship/config/sermonLibrary";
export function PodcastPage() {
  return (
    <EditorialPage route="/podcast/" title="Sermons" sections={sections} />
  );
}
