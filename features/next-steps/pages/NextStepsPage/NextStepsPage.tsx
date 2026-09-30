/** @edit-guide /next/ page composition. Each section owns its folder; shared hero imagery is configured in config/pageHeroes.ts. */
import { PageHero } from "@/components/content/PageHero";
import { pageHeroes } from "@/config/pageHeroes";
import { NextStepsIntro } from "./components/NextStepsIntro";
import { GroupsSection } from "./components/GroupsSection";
import { ServiceSection } from "./components/ServiceSection";
import { MembershipSection } from "./components/MembershipSection";
export function NextStepsPage() {
  return (
    <main id="content">
      <PageHero title="Next Steps" image={pageHeroes["/next/"].image} />
      <NextStepsIntro />
      <GroupsSection />
      <ServiceSection />
      <MembershipSection />
    </main>
  );
}
