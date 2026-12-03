/** @edit-guide /preschool/handbook/ — handbook PDF document card with prominent open action and contact note. */
import { PageHero } from "@/components/content/PageHero";
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionGroup } from "@/components/content/ActionGroup";
import { SiteLink } from "@/components/navigation/SiteLink";
import { pageHeroes } from "@/config/pageHeroes";
import { PreschoolSubnav } from "../../components/PreschoolSubnav";
import { PreschoolContact } from "../../components/PreschoolContact";
import { preschool } from "../../config/program";

const HANDBOOK_PDF = "/assets/preschool/preschool-handbook.pdf";

export function PreschoolHandbookPage() {
  return (
    <main id="content">
      <PageHero
        title="Preschool Handbook"
        image={pageHeroes["/preschool/handbook/"].image}
      />
      <PreschoolSubnav />

      <SectionFrame id="preschool-handbook-intro">
        <div className="tw:grid tw:gap-8 tw:md:grid-cols-2 tw:md:items-start tw:md:gap-12">
          <SectionHeading
            id="preschool-handbook-intro"
            eyebrow="Family Handbook"
            title="Everything you need to know."
          >
            Our family handbook explains daily routines, health and safety
            policies, tuition and attendance expectations, and how we partner
            with parents.
          </SectionHeading>

          <div className="tw:rounded-[28px] tw:border tw:border-[#dbe6f5] tw:bg-victory-mist tw:p-6 tw:md:p-8">
            <div className="tw:mb-4 tw:flex tw:items-center tw:gap-3">
              <div className="tw:flex tw:h-12 tw:w-12 tw:shrink-0 tw:items-center tw:justify-center tw:rounded-xl tw:bg-victory-blue">
                <svg
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="tw:h-6 tw:w-6 tw:text-white"
                >
                  <path d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0 0 16.5 9h-1.875a1.875 1.875 0 0 1-1.875-1.875V5.25A3.75 3.75 0 0 0 9 1.5H5.625Z" />
                  <path d="M12.971 1.816A5.23 5.23 0 0 1 14.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 0 1 3.434 1.279 9.768 9.768 0 0 0-6.963-6.963Z" />
                </svg>
              </div>
              <div>
                <p className="tw:font-label tw:text-xs tw:font-semibold tw:tracking-[0.16em] tw:text-victory-blue tw:uppercase">
                  PDF Document
                </p>
                <p className="tw:font-heading tw:text-lg tw:text-victory-ink">
                  Victory Preschool Family Handbook
                </p>
              </div>
            </div>
            <p className="tw:mb-5 tw:text-sm tw:leading-relaxed tw:text-victory-text">
              Covers enrollment, daily schedule, health and safety, fees and
              attendance policies, behavior guidance, communication, and our
              Christian mission.
            </p>
            <ActionGroup
              primary={{
                href: HANDBOOK_PDF,
                label: "Open the Preschool Handbook (PDF)",
              }}
            />
          </div>
        </div>
      </SectionFrame>

      <SectionFrame id="preschool-handbook-contact" tone="mist">
        <SectionHeading
          id="preschool-handbook-contact"
          eyebrow="Questions?"
          title="We're happy to help."
        >
          Questions about a policy? Contact the director at{" "}
          <SiteLink
            href={preschool.emailHref}
            className="tw:font-medium tw:text-victory-blue tw:underline tw:underline-offset-4"
          >
            {preschool.email}
          </SiteLink>{" "}
          or{" "}
          <SiteLink
            href={preschool.phoneHref}
            className="tw:font-medium tw:text-victory-blue tw:underline tw:underline-offset-4"
          >
            {preschool.phone}
          </SiteLink>
          .
        </SectionHeading>
        <ActionGroup
          primary={{ href: "/preschool/tour/", label: "Request a Tour" }}
          secondary={[{ href: "/preschool/contact/", label: "Contact Us" }]}
        />
      </SectionFrame>

      <PreschoolContact tone="white" />
    </main>
  );
}
