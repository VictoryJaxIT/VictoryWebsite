/** @edit-guide ClassesSection layout for /connect/. Class copy and schedules live in ../../config/classes.ts. */
import { StartingPointSection } from "../StartingPointSection";
import { AdultStudiesSection } from "../AdultStudiesSection";
import { GriefShareSection } from "../GriefShareSection";
import { KidsClassesSection } from "../KidsClassesSection";
export function ClassesSection() {
  return (
    <>
      <StartingPointSection />
      <AdultStudiesSection />
      <GriefShareSection />
      <KidsClassesSection />
    </>
  );
}
