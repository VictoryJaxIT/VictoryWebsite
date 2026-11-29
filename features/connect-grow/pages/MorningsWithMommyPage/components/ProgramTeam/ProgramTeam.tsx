/** @edit-guide Mornings with Mommy section. Edit layout here and program details in ../../config/program.ts. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import Image from "next/image";
import { ActionGroup } from "@/components/content/ActionGroup";
import { team, registrationUrl, contactUrl } from "../../config/program";
export function ProgramTeam() {
  return (
    <SectionFrame id="mwm-team" tone="mist">
      <div className="tw:grid tw:items-center tw:gap-7 tw:md:grid-cols-2 tw:md:gap-12">
        <div className="tw:grid tw:grid-cols-2 tw:gap-5">
          {team.map((person) => (
            <article key={person.name}>
              <Image
                src={person.image}
                alt={person.name}
                width={384}
                height={512}
                unoptimized
                className="tw:mb-4 tw:aspect-[3/4] tw:h-auto tw:w-full tw:rounded-[28px] tw:object-cover tw:object-top"
              />
              <h3 className="tw:mb-2 tw:font-heading tw:text-2xl">
                {person.name}
              </h3>
              <p className="tw:mb-0 tw:text-sm tw:text-victory-blue">
                {person.role}
              </p>
            </article>
          ))}
        </div>
        <div>
          <SectionHeading
            id="mwm-team"
            eyebrow="Meet the Team"
            title="Ready to join the fun?"
          >
            We would love to welcome your family. Register for a session or
            reach out with your questions.
          </SectionHeading>
          <ActionGroup
            primary={{ href: registrationUrl, label: "Register" }}
            secondary={[{ href: contactUrl, label: "Contact the Team" }]}
          />
        </div>
      </div>
    </SectionFrame>
  );
}
