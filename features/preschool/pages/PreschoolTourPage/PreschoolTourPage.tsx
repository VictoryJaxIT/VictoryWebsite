/** @edit-guide /preschool/tour/ composition. Tour embed URL and contact facts live in ../../config/program.ts. */
import { PageHero } from "@/components/content/PageHero";
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionGroup } from "@/components/content/ActionGroup";
import { SiteLink } from "@/components/navigation/SiteLink";
import { pageHeroes } from "@/config/pageHeroes";
import { PreschoolSubnav } from "../../components/PreschoolSubnav";
import { preschool } from "../../config/program";

export function PreschoolTourPage() {
  return (
    <main id="content">
      <PageHero
        title={pageHeroes["/preschool/tour/"].title}
        eyebrow={preschool.shortName}
        image={pageHeroes["/preschool/tour/"].image}
      />
      <PreschoolSubnav />

      <SectionFrame id="preschool-tour-form" tone="white">
        <SectionHeading
          id="preschool-tour-form"
          eyebrow="Visit Our Campus"
          title="Request a preschool tour."
        >
          The best way to get to know Victory Preschool is to visit. Complete
          the form below to request a tour with our team.
        </SectionHeading>

        <iframe
          src={preschool.tourEmbedUrl}
          title="Victory Preschool tour request form"
          loading="lazy"
          className="tw:block tw:min-h-[900px] tw:w-full tw:rounded-[28px] tw:border tw:border-[#dbe6f5] tw:bg-white"
        />
      </SectionFrame>

      <SectionFrame id="preschool-tour-contact" tone="mist">
        <div className="tw:grid tw:gap-8 tw:md:grid-cols-2 tw:md:gap-12">
          <SectionHeading
            id="preschool-tour-contact"
            eyebrow="Direct Contact"
            title="Prefer to talk with us?"
          >
            Call {preschool.phone} or email {preschool.email}. We are happy to
            schedule a visit that fits your family.
          </SectionHeading>

          <div className="tw:rounded-[28px] tw:bg-white tw:p-6 tw:md:p-8">
            <p className="tw:mb-1 tw:font-label tw:text-xs tw:font-semibold tw:tracking-[0.16em] tw:text-victory-blue tw:uppercase">
              {preschool.name}
            </p>
            <address className="tw:mb-4 tw:not-italic tw:leading-relaxed">
              <SiteLink
                href={preschool.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tw:text-victory-blue tw:underline tw:underline-offset-4"
              >
                {preschool.address.line1}
                <br />
                {preschool.address.line2}
              </SiteLink>
            </address>
            <p className="tw:mb-1 tw:text-victory-text">
              <span className="tw:font-medium tw:text-victory-ink">Phone:</span>{" "}
              <SiteLink
                href={preschool.phoneHref}
                className="tw:text-victory-blue tw:underline tw:underline-offset-4"
              >
                {preschool.phone}
              </SiteLink>
            </p>
            <p className="tw:mb-5 tw:text-victory-text">
              <span className="tw:font-medium tw:text-victory-ink">Email:</span>{" "}
              <SiteLink
                href={preschool.emailHref}
                className="tw:text-victory-blue tw:underline tw:underline-offset-4"
              >
                {preschool.email}
              </SiteLink>
            </p>
            <ActionGroup
              primary={{
                href: preschool.phoneHref,
                label: `Call ${preschool.phone}`,
              }}
              secondary={[{ href: preschool.emailHref, label: "Email Director" }]}
              supporting={[
                { href: "/preschool/contact/", label: "Contact & Directions" },
              ]}
            />
          </div>
        </div>
      </SectionFrame>
    </main>
  );
}
