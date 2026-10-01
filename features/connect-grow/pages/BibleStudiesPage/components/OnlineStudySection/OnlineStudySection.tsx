/** @edit-guide Bible Studies section. Styling stays in TSX/Tailwind; study copy lives in config/studies.ts. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionGroup } from "@/components/content/ActionGroup";
import { zoom } from "../../config/studies";
export function OnlineStudySection() {
  return (
    <SectionFrame id="online-study">
      <div className="tw:grid tw:items-center tw:gap-6 tw:md:grid-cols-2 tw:md:gap-12">
        <SectionHeading
          id="online-study"
          eyebrow="Grow in Faith"
          title="Explore God's Word together."
        />
        <div>
          <p className="tw:mb-4 tw:leading-relaxed">
            Join our Sunday and Thursday morning Bible studies online via Zoom.
            Participate, ask questions and grow with us.
          </p>
          <ActionGroup primary={{ href: zoom.href, label: "Join via Zoom" }} />
          <p className="tw:mt-3 tw:mb-0 tw:text-sm">
            Passcode: <strong>{zoom.passcode}</strong>
          </p>
        </div>
      </div>
    </SectionFrame>
  );
}
