/** @edit-guide GriefShareSection layout for /connect/. Class copy and schedules live in ../../config/classes.ts. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionLink } from "@/components/content/ActionLink";
import { adultClasses } from "../../config/classes";
export function GriefShareSection() {
  const item = adultClasses.find((item) => item.title === "GriefShare")!;
  return (
    <SectionFrame id="griefShare">
      <div className="tw:grid tw:items-center tw:gap-6 tw:md:grid-cols-2 tw:md:gap-12">
        <SectionHeading
          id="griefShare"
          eyebrow="Support Through Loss"
          title="GriefShare"
        />
        <div>
          <p className="tw:mb-3 tw:text-sm tw:font-medium tw:text-victory-blue">
            {item.schedule}
          </p>
          <p className="tw:mb-3 tw:leading-relaxed">{item.description}</p>
          <ActionLink href="/contact/" secondary compact>
            Ask About GriefShare
          </ActionLink>
        </div>
      </div>
    </SectionFrame>
  );
}
