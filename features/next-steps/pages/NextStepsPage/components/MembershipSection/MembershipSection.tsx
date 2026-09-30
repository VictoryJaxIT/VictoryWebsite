/** @edit-guide Next Steps MembershipSection: visitor copy, actions and Tailwind layout. Preserve the original NS* anchors and external quiz destination. */
import { NextStepSection } from "../NextStepSection";
import { ActionLink } from "@/components/content/ActionLink";
export function MembershipSection() {
  return (
    <>
      <NextStepSection
        id="NSMembership"
        eyebrow="Join the family"
        title="Become a Member"
        tone="mist"
        image="/assets/victory/89282d99516b-2024.03-Silverleaf-Egg-Hunt-768x1024.jpg"
        alt=""
        primary={{ href: "/starting-point/", label: "Explore Starting Point" }}
      >
        <p>
          We would love for you to join us in membership! Membership brings you
          closer to a family of believers and expresses your commitment to your
          Savior.
        </p>
        <p>
          Begin with our introductory class to learn about our beliefs and
          values, get to know our pastor, and share your spiritual needs.
        </p>
      </NextStepSection>
      <div className="tw:mx-auto tw:flex tw:max-w-victory tw:flex-wrap tw:items-center tw:gap-x-3 tw:px-5 tw:py-7 tw:text-base tw:md:px-6">
        <span>Not sure which step is right for you?</span>
        <ActionLink href="/contact/" secondary compact>
          Contact Us
        </ActionLink>
      </div>
    </>
  );
}
