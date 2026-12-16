/** @edit-guide /preschool/calendar/ — school-year calendar image with download link and contact block. */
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
      image={images.building}
    >
      <PreschoolSection
        id="preschool-calendar-intro"
        eyebrow="School year archive"
        title="2025-2026 calendar"
      >
        <p>
          These dates are from the previous school year.{" "}
          <SiteLink href={preschool.emailHref}>
            Ask the director for the current schedule
          </SiteLink>
          .
        </p>
        <div className="preschool-grid preschool-grid--2">
          <div>
            <h3>Key dates</h3>
            {[
              {
                period: "Fall 2025",
                dates: [
                  ["Aug 18", "First day of VPK"],
                  ["Aug 20", "First day of 3K"],
                  ["Nov 26-28", "Preschool closed"],
                ],
              },
              {
                period: "Winter 2025-26",
                dates: [
                  ["Dec 22-Jan 5", "Winter break"],
                  ["Jan 19", "Preschool closed"],
                  ["Feb 16", "Preschool closed"],
                ],
              },
              {
                period: "Spring 2026",
                dates: [
                  ["Mar 16-20", "Spring break"],
                  ["May 14", "Last day of 3K and VPK"],
                  ["May 15", "VPK graduation"],
                ],
              },
            ].map(({ period, dates }) => (
              <details
                key={period}
                className="preschool-disclosure"
                name="school-term"
              >
                <summary>{period}</summary>
                <ul className="preschool-schedule">
                  {dates.map(([date, label]) => (
                    <li key={date}>
                      <span>{date}</span>
                      <span>{label}</span>
                    </li>
                  ))}
                </ul>
              </details>
            ))}
            <PreschoolActions>
              <a href={images.calendar} download className="button">
                Download 2025-26 calendar
              </a>
            </PreschoolActions>
          </div>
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
        </div>
      </PreschoolSection>
    </PreschoolPage>
  );
}
