/** @edit-guide Compact next-step invitation; keep the nextSteps anchor for existing links. Copy lives in config/startHere.ts. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionGroup } from "@/components/content/ActionGroup";
import { startHereContent as copy } from "@/features/new-here/config/startHere";
export function NextStepsSection() {
  return (
    <SectionFrame id="nextSteps">
      <SectionHeading
        id="nextSteps"
        eyebrow="Next steps"
        title="Ready for more?"
      >
        {copy.nextIntro[0]}
      </SectionHeading>
      <ActionGroup primary={{ href: "/connect/", label: "Get Connected" }} />
    </SectionFrame>
  );
}
