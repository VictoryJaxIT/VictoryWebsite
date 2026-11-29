/** @edit-guide StartingPointSection layout for /connect/. Class copy and schedules live in ../../config/classes.ts. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { SectionPhoto } from "@/components/content/SectionPhoto";
import { ActionGroup } from "@/components/content/ActionGroup";
import { adultClasses } from "../../config/classes";
export function StartingPointSection() {
  const item = adultClasses[0];
  return (
    <SectionFrame id="classes">
      <div className="tw:grid tw:items-center tw:gap-7 tw:md:grid-cols-2 tw:md:gap-12">
        <div>
          <SectionHeading
            id="classes"
            eyebrow="Connect and Grow"
            title="Starting Point"
          >
            {item.description}
          </SectionHeading>
          <ActionGroup
            primary={{
              href: "/starting-point/",
              label: "Explore Starting Point",
            }}
            secondary={[{ href: "/beliefs/", label: "Our Beliefs" }]}
          />
        </div>
        <SectionPhoto
          src="/assets/victory/a996e678472b-DSC_0161-1024x683.jpg"
          alt="Learning together at Victory"
        />
      </div>
    </SectionFrame>
  );
}
