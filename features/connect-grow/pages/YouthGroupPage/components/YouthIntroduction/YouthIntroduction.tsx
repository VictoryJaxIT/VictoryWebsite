/** @edit-guide Youth Group section layout. Keep styling in TSX/Tailwind and captured content in config/youth.ts. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { SectionPhoto } from "@/components/content/SectionPhoto";
import { ActionGroup } from "@/components/content/ActionGroup";
export function YouthIntroduction() {
  return (
    <SectionFrame id="youth-introduction">
      <div className="tw:grid tw:items-center tw:gap-7 tw:md:grid-cols-2 tw:md:gap-12">
        <div>
          <SectionHeading
            id="youth-introduction"
            eyebrow="Faith and Friendship"
            title="Grow together. Have fun together."
          >
            Victory&apos;s Youth Group brings young people together through monthly
            events and outings, primarily for grades 4 through 9.
          </SectionHeading>
          <p className="tw:mb-5 tw:leading-relaxed">
            Build Christian friendships and share time together. Check the
            calendar for activities or contact us to learn how to get involved.
          </p>
          <ActionGroup
            primary={{ href: "/calendar/", label: "Calendar & Events" }}
            secondary={[{ href: "/contact/", label: "Ask About Youth Group" }]}
          />
        </div>
        <SectionPhoto
          src="/assets/victory/255c65d645a9-signal-2025-01-21-130241_002-1024x768.jpeg"
          alt="Victory youth gathered around a table for games"
        />
      </div>
    </SectionFrame>
  );
}
