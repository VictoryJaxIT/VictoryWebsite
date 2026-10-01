/** @edit-guide /mwm/ page composition. Each section owns its folder; program facts and links live in config/program.ts. */
import { PageHero } from "@/components/content/PageHero";
import { pageHeroes } from "@/config/pageHeroes";
import { ProgramIntroduction } from "./components/ProgramIntroduction";
import { SessionThemes } from "./components/SessionThemes";
import { ProgramQuestions } from "./components/ProgramQuestions";
import { ProgramTeam } from "./components/ProgramTeam";
export function MorningsWithMommyPage() {
  return (
    <main id="content">
      <PageHero title="Mornings with Mommy" image={pageHeroes["/mwm/"].image} />
      <ProgramIntroduction />
      <SessionThemes />
      <ProgramQuestions />
      <ProgramTeam />
    </main>
  );
}
