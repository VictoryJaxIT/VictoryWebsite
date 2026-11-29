/** @edit-guide Youth Group section layout. Keep styling in TSX/Tailwind and captured content in config/youth.ts. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { SectionPhoto } from "@/components/content/SectionPhoto";
export function YouthEventHighlight() {
  return (
    <SectionFrame id="youth-event" tone="mist">
      <div className="tw:grid tw:items-center tw:gap-7 tw:md:grid-cols-2 tw:md:gap-12">
        <SectionPhoto
          src="/assets/victory/faffadbd7000-2025.10-YG-Minute-to-Win-It.png"
          alt="Minute to Win It Games event poster from October 2025"
          contain
        />
        <div>
          <SectionHeading
            id="youth-event"
            eyebrow="From the Event Archive"
            title="Minute to Win It Games"
          >
            An evening of games, competition, prizes and fun for youth in grades
            4 through 9.
          </SectionHeading>
          <dl className="tw:mb-4 tw:grid tw:grid-cols-[auto_1fr] tw:gap-x-4 tw:gap-y-2 tw:text-base">
            <dt className="tw:font-semibold">When</dt>
            <dd className="tw:m-0">October 11, 2025, 6-8pm</dd>
            <dt className="tw:font-semibold">Where</dt>
            <dd className="tw:m-0">
              <a
                href="https://maps.apple/p/~ioTQcabGPqhBP"
                className="tw:text-victory-blue tw:underline tw:underline-offset-4"
              >
                Church, 4651 Kernan Blvd S
              </a>
            </dd>
            <dt className="tw:font-semibold">Cost</dt>
            <dd className="tw:m-0">Free</dd>
          </dl>
          <p className="tw:mb-0 tw:text-sm tw:leading-relaxed">
            This is a past event. For current activities and registration
            information, check the calendar or contact the church.
          </p>
        </div>
      </div>
    </SectionFrame>
  );
}
