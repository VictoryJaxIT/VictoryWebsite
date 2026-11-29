/** @edit-guide /youth/ composition. Each section owns its folder; news details live in config/youth.ts. */
import { PageHero } from "@/components/content/PageHero";
import { pageHeroes } from "@/config/pageHeroes";
import { YouthIntroduction } from "./components/YouthIntroduction";
import { YouthEventHighlight } from "./components/YouthEventHighlight";
import { YouthNews } from "./components/YouthNews";
export function YouthGroupPage() {
  return (
    <main id="content">
      <PageHero title="Youth Group" image={pageHeroes["/youth/"].image} />
      <YouthIntroduction />
      <YouthEventHighlight />
      <YouthNews />
    </main>
  );
}
