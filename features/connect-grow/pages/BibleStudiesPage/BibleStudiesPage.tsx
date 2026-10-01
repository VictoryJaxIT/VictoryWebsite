/** @edit-guide /study/ composition. Edit topics and public Zoom details in config/studies.ts; each section owns a component folder. */
import { PageHero } from "@/components/content/PageHero";
import { pageHeroes } from "@/config/pageHeroes";
import { OnlineStudySection } from "./components/OnlineStudySection";
import { StudySection } from "./components/StudySection";
import { NeighborhoodStudiesSection } from "./components/NeighborhoodStudiesSection";
import { studies } from "./config/studies";
export function BibleStudiesPage() {
  return (
    <main id="content">
      <PageHero title="Bible Studies" image={pageHeroes["/study/"].image} />
      <OnlineStudySection />
      <StudySection study={studies[0]} />
      <StudySection study={studies[1]} reverse />
      <NeighborhoodStudiesSection />
      <StudySection study={studies[2]} reverse />
    </main>
  );
}
