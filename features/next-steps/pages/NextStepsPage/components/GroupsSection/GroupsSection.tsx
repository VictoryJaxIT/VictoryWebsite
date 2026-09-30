/** @edit-guide Next Steps GroupsSection: visitor copy, actions and Tailwind layout. Preserve the original NS* anchors and external quiz destination. */
import { NextStepSection } from "../NextStepSection";
export function GroupsSection() {
  return (
    <div id="whatToExpect">
      <NextStepSection
        id="NSGroupsAndClasses"
        eyebrow="Connect and grow"
        title="Groups and Classes"
        tone="mist"
        image="/assets/victory/47cd50759a81-life-group-nov-2025.avif"
        alt="Victory life group members sharing a meal"
        primary={{ href: "/connect/", label: "Explore Groups and Classes" }}
      >
        <p>
          Meet other Christians in a life group. Groups gather regularly around
          shared interests, life stages, and ages to build friendships and do
          life together as family.
        </p>
        <p>
          Our free classes help you learn about God, faith, and Christianity,
          with a variety of times, topics, age groups, and levels of study.
        </p>
      </NextStepSection>
    </div>
  );
}
