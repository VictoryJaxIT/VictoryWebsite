/** @edit-guide Start Here WelcomeSection layout and actions. Original copy is in features/new-here/config/startHere.ts; shared presentation in components/content. */
import { PageHero } from "@/components/content/PageHero";
import { pageHeroes } from "@/config/pageHeroes";
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionGroup } from "@/components/content/ActionGroup";
import { startHereContent as copy } from "@/features/new-here/config/startHere";
export function WelcomeSection() {
  return (
    <>
      <PageHero
        title="Start Here"
        image={pageHeroes["/start/"].image}
        eyebrow="Welcome to Victory"
      />
      <SectionFrame id="welcome">
        <SectionHeading
          id="welcome"
          eyebrow="Welcome home"
          title="Find Family at Victory."
        />
        <div className="tw:max-w-3xl tw:text-lg tw:leading-relaxed">
          {copy.welcome.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ActionGroup
          primary={{ href: "#planYourVisit", label: "Plan Your Visit" }}
          secondary={[
            { href: "#whatToExpect", label: "What to Expect" },
            { href: "#nextSteps", label: "Next Steps" },
          ]}
        />
      </SectionFrame>
    </>
  );
}
