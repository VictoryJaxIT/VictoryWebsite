/** @edit-guide Sermon library alias. All three routes share content in features/worship/config/sermonLibrary.ts. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "@/features/worship/config/sermonLibrary";
export function SermonsPage() {
  return (
    <EditorialPage route="/sermons/" title="Sermons" sections={sections} />
  );
}
