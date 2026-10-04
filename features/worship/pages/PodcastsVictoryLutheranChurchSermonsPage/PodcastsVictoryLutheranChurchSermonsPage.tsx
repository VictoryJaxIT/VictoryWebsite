/** @edit-guide Sermon library alias. All three routes share content in features/worship/config/sermonLibrary.ts. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "@/features/worship/config/sermonLibrary";
export function PodcastsVictoryLutheranChurchSermonsPage() {
  return (
    <EditorialPage
      route="/podcasts/victory-lutheran-church-sermons/"
      title="Sermons"
      sections={sections}
    />
  );
}
