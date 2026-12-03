/** @edit-guide /preschool/calendar/ — school-year calendar image with download link and contact block. */
import { PageHero } from "@/components/content/PageHero";
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionGroup } from "@/components/content/ActionGroup";
import { SiteLink } from "@/components/navigation/SiteLink";
import { pageHeroes } from "@/config/pageHeroes";
import { PreschoolSubnav } from "../../components/PreschoolSubnav";
import { PreschoolContact } from "../../components/PreschoolContact";
import { images, preschool } from "../../config/program";

export function PreschoolCalendarPage() {
  return (
    <main id="content">
      <PageHero
        title="School Calendar"
        image={pageHeroes["/preschool/calendar/"].image}
      />
      <PreschoolSubnav />

      <SectionFrame id="preschool-calendar-intro">
        <SectionHeading
          id="preschool-calendar-intro"
          eyebrow="2025–2026 School Year"
          title="Your year at a glance."
        >
          The current school-year calendar. Contact the director if you need a
          printed copy or an event detail.
        </SectionHeading>
        <div className="tw:overflow-hidden tw:rounded-[28px] tw:border tw:border-[#dbe6f5]">
          <a
            href={images.calendar}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View full-size school calendar"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images.calendar}
              alt="Victory Lutheran Preschool 2025–2026 school calendar"
              className="tw:w-full tw:object-contain"
              loading="lazy"
            />
          </a>
        </div>
      </SectionFrame>

      <SectionFrame id="preschool-calendar-actions" tone="mist">
        <SectionHeading
          id="preschool-calendar-actions"
          eyebrow="Download & Contact"
          title="Take the calendar with you."
        />
        <div className="tw:flex tw:flex-col tw:gap-6 tw:sm:flex-row tw:sm:items-center">
          <ActionGroup
            primary={{
              href: images.calendar,
              label: "Download Calendar",
            }}
            supporting={[
              { href: preschool.emailHref, label: preschool.email },
              { href: preschool.phoneHref, label: preschool.phone },
            ]}
          />
          <p className="tw:text-sm tw:text-victory-text">
            Need a printed copy?{" "}
            <SiteLink
              href={preschool.emailHref}
              className="tw:font-medium tw:text-victory-blue tw:underline tw:underline-offset-4"
            >
              Email the director
            </SiteLink>{" "}
            or call{" "}
            <SiteLink
              href={preschool.phoneHref}
              className="tw:font-medium tw:text-victory-blue tw:underline tw:underline-offset-4"
            >
              {preschool.phone}
            </SiteLink>
            .
          </p>
        </div>
      </SectionFrame>

      <PreschoolContact tone="white" />
    </main>
  );
}
