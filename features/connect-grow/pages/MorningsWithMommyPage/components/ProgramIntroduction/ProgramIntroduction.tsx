/** @edit-guide Mornings with Mommy section. Edit layout here and program details in ../../config/program.ts. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { SectionPhoto } from "@/components/content/SectionPhoto";
import { ActionGroup } from "@/components/content/ActionGroup";
import { registrationUrl, contactUrl } from "../../config/program";
export function ProgramIntroduction() {
  return (
    <SectionFrame id="mwm-introduction">
      <div className="tw:grid tw:items-center tw:gap-7 tw:md:grid-cols-2 tw:md:gap-12">
        <div>
          <SectionHeading
            id="mwm-introduction"
            eyebrow="Learn, Play and Connect"
            title="A morning to share."
          >
            Enjoy activities with your children and meet other families. We do
            the planning so you can explore, play and make memories together.
          </SectionHeading>
          <p className="tw:mb-4 tw:leading-relaxed">
            Mornings with Mommy is not preschool or childcare. Infants, toddlers
            and preschoolers attend with an adult. Dads, grandparents and
            nannies are welcome too!
          </p>
          <p className="tw:mb-5 tw:font-medium tw:text-victory-blue">
            $7 per family, per session
          </p>
          <ActionGroup
            primary={{ href: registrationUrl, label: "Register for a Session" }}
            secondary={[{ href: contactUrl, label: "Contact the Team" }]}
          />
        </div>
        <SectionPhoto
          src="/assets/victory/790a4eebdc9c-mornings-with-mommy-marketing-pic.jpg"
          alt="Children exploring paint and creative play"
        />
      </div>
    </SectionFrame>
  );
}
