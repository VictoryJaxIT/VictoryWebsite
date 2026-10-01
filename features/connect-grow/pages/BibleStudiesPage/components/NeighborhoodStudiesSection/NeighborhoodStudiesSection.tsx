/** @edit-guide Bible Studies section. Styling stays in TSX/Tailwind; study copy lives in config/studies.ts. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { SectionPhoto } from "@/components/content/SectionPhoto";
import { ActionLink } from "@/components/content/ActionLink";
import { neighborhoodStudies } from "../../config/studies";
export function NeighborhoodStudiesSection() {
  return (
    <SectionFrame id="neighborhood-studies" tone="mist">
      <div className="tw:grid tw:items-center tw:gap-7 tw:md:grid-cols-2 tw:md:gap-12">
        <div>
          <SectionHeading
            id="neighborhood-studies"
            eyebrow="Victory on the Move"
            title="Faith and fellowship, closer to home."
          />
          <SectionPhoto
            src="/assets/victory/0ba3c18f899d-st-johns-bs-oct-2025-1024x576.avif"
            alt="Victory Bible study gathering in St. Johns County"
          />
        </div>
        <div className="tw:space-y-6">
          {neighborhoodStudies.map((study) => (
            <article key={study.title}>
              <h3 className="tw:mb-2 tw:font-heading tw:text-2xl">
                {study.title}
              </h3>
              <p className="tw:mb-2 tw:text-sm tw:font-medium tw:text-victory-blue">
                {study.location}
              </p>
              <p className="tw:mb-0 tw:leading-relaxed">{study.description}</p>
            </article>
          ))}
          <ActionLink href="/contact/" secondary compact>
            Ask About a Local Study
          </ActionLink>
        </div>
      </div>
    </SectionFrame>
  );
}
