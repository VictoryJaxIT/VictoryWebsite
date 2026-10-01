/** @edit-guide KidsClassesSection layout for /connect/. Class copy and schedules live in ../../config/classes.ts. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ClassListing } from "../ClassListing";
import { kidsClasses } from "../../config/classes";
export function KidsClassesSection() {
  return (
    <SectionFrame id="kidsClasses" tone="mist">
      <SectionHeading
        id="kidsClasses"
        eyebrow="Classes for Kids"
        title="Faith that grows with them."
      />
      <div className="tw:grid tw:gap-7 tw:md:grid-cols-2">
        {kidsClasses.map((item) => (
          <ClassListing key={item.title} item={item} />
        ))}
      </div>
    </SectionFrame>
  );
}
