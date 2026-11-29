/** @edit-guide /worship/ composition and section order. Preserve worship-on-demand, worshipFolder and connectionCard inbound anchors. */
import { PageHero } from "@/components/content/PageHero";
import { pageHeroes } from "@/config/pageHeroes";
import { WorshipWatchSection } from "./components/WorshipWatchSection";
import { WorshipBulletin } from "./components/WorshipBulletin";
import { WorshipResponseSection } from "./components/WorshipResponseSection";
export function WorshipPage() {
  return (
    <main id="content">
      <PageHero title="Online Worship" image={pageHeroes["/worship/"].image} />
      <WorshipWatchSection />
      <WorshipBulletin />
      <WorshipResponseSection />
    </main>
  );
}
