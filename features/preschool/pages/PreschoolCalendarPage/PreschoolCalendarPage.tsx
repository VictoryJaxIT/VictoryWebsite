/** @edit-guide /preschool/calendar/ — school-year calendar image with download link and contact block. */
import { CallToAction } from "@/components/content/CallToAction";
import { SiteLink } from "@/components/navigation/SiteLink";
import { PreschoolPage } from "../../components/PreschoolPage";
import { PreschoolSection } from "../../components/PreschoolSection";
import { PreschoolActions } from "../../components/PreschoolActions";
import { images, preschool } from "../../config/program";

export function PreschoolCalendarPage() {
  return (
    <PreschoolPage
      title="School Calendar"
      eyebrow={preschool.shortName}
      intro="Your year at a glance. Contact the director if you need a printed copy or an event detail."
      image={images.calendar}
    >
      <PreschoolSection
        id="preschool-calendar-intro"
        eyebrow="2025-2026 School Year"
        title="Important Dates"
      >
        <p>
          The current school-year calendar shows holidays, early dismissals,
          special events, and breaks. Download the calendar image or contact the
          director if you need a printed copy or details about a specific event.
        </p>
        <figure className="preschool-figure">
          <a
            href={images.calendar}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View full-size school calendar"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images.calendar}
              alt="Victory Lutheran Preschool 2025-2026 school calendar"
              loading="lazy"
            />
          </a>
        </figure>
      </PreschoolSection>

      <PreschoolSection
        id="preschool-calendar-actions"
        tone="gray"
        eyebrow="Download & Contact"
        title="Take the calendar with you."
      >
        <p>
          Need a printed copy?{" "}
          <SiteLink href={preschool.emailHref}>Email the director</SiteLink> or
          call <SiteLink href={preschool.phoneHref}>{preschool.phone}</SiteLink>
          .
        </p>
        <PreschoolActions>
          <CallToAction href={images.calendar}>Download Calendar</CallToAction>
          <CallToAction href={preschool.emailHref}>
            {preschool.email}
          </CallToAction>
          <CallToAction href={preschool.phoneHref}>
            {preschool.phone}
          </CallToAction>
        </PreschoolActions>
      </PreschoolSection>
    </PreschoolPage>
  );
}
