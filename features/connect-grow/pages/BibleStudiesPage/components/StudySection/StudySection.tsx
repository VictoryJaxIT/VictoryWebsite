/** @edit-guide Bible Studies section. Styling stays in TSX/Tailwind; study copy lives in config/studies.ts. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { SectionPhoto } from "@/components/content/SectionPhoto";
import { ActionLink } from "@/components/content/ActionLink";
import { studies } from "../../config/studies";
export function StudySection({
  study,
  reverse = false,
}: {
  study: (typeof studies)[number];
  reverse?: boolean;
}) {
  return (
    <SectionFrame id={study.id} tone={reverse ? "white" : "mist"}>
      <div className="tw:grid tw:items-center tw:gap-7 tw:md:grid-cols-2 tw:md:gap-12">
        <div className={reverse ? "tw:md:order-2" : ""}>
          <SectionHeading
            id={study.id}
            eyebrow={study.eyebrow}
            title={study.title}
          >
            {study.description}
          </SectionHeading>
          <p className="tw:mb-3 tw:font-medium tw:text-victory-blue">
            {study.schedule}
          </p>
          {study.resource && (
            <ActionLink href={study.resource} secondary compact>
              Study Resources (PDF)
            </ActionLink>
          )}
        </div>
        <div className={reverse ? "tw:md:order-1" : ""}>
          <SectionPhoto src={study.image} alt={study.alt} />
        </div>
      </div>
    </SectionFrame>
  );
}
