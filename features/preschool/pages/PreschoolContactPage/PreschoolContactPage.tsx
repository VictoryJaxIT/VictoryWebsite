/** @edit-guide /preschool/contact/ composition. Contact details, map URL and social links live in ../../config/program.ts. */
import { PageHero } from "@/components/content/PageHero";
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionGroup } from "@/components/content/ActionGroup";
import { SiteLink } from "@/components/navigation/SiteLink";
import { pageHeroes } from "@/config/pageHeroes";
import { PreschoolSubnav } from "../../components/PreschoolSubnav";
import { preschool } from "../../config/program";

const socialChannels = [
  {
    platform: "Facebook",
    label: "Victory Lutheran Preschool",
    href: preschool.facebook,
  },
  {
    platform: "Instagram",
    label: "@victorylutheranchurchjax",
    href: preschool.instagram,
  },
  {
    platform: "YouTube",
    label: "Kids’ Messages",
    href: preschool.kidsMessages,
  },
] as const;

export function PreschoolContactPage() {
  return (
    <main id="content">
      <PageHero
        title={pageHeroes["/preschool/contact/"].title}
        eyebrow={preschool.shortName}
        image={pageHeroes["/preschool/contact/"].image}
      />
      <PreschoolSubnav />

      <SectionFrame id="preschool-contact-details" tone="white">
        <div className="tw:grid tw:items-start tw:gap-8 tw:md:grid-cols-2 tw:md:gap-12">
          <div>
            <SectionHeading
              id="preschool-contact-details"
              eyebrow="Get in Touch"
              title="We look forward to hearing from you!"
            >
              Please contact us with any questions or comments using the
              information below.
            </SectionHeading>
            <p className="tw:mb-2 tw:text-base tw:leading-relaxed tw:text-victory-text">
              {preschool.schoolHours}
            </p>
            <p className="tw:mb-6 tw:text-base tw:leading-relaxed tw:text-victory-text">
              {preschool.extendedCare}
            </p>
            <ActionGroup
              primary={{ href: "/preschool/tour/", label: "Request a Tour" }}
              secondary={[
                { href: preschool.emailHref, label: "Email Us" },
              ]}
            />
          </div>

          <div className="tw:rounded-[28px] tw:bg-victory-mist tw:p-6 tw:md:p-8">
            <p className="tw:mb-2 tw:font-label tw:text-xs tw:font-semibold tw:tracking-[0.16em] tw:text-victory-blue tw:uppercase">
              {preschool.name}
            </p>
            <dl className="tw:mb-5 tw:space-y-4">
              <div>
                <dt className="tw:text-sm tw:font-semibold tw:text-victory-ink">
                  Email
                </dt>
                <dd className="tw:m-0">
                  <SiteLink
                    href={preschool.emailHref}
                    className="tw:text-victory-blue tw:underline tw:underline-offset-4 tw:hover:text-victory-ink"
                  >
                    {preschool.email}
                  </SiteLink>
                </dd>
              </div>
              <div>
                <dt className="tw:text-sm tw:font-semibold tw:text-victory-ink">
                  Telephone
                </dt>
                <dd className="tw:m-0">
                  <SiteLink
                    href={preschool.phoneHref}
                    className="tw:text-victory-blue tw:underline tw:underline-offset-4 tw:hover:text-victory-ink"
                  >
                    {preschool.phone}
                  </SiteLink>
                </dd>
              </div>
              <div>
                <dt className="tw:text-sm tw:font-semibold tw:text-victory-ink">
                  Preschool Address
                </dt>
                <dd className="tw:m-0">
                  <address className="tw:not-italic tw:leading-relaxed tw:text-victory-text">
                    {preschool.address.line1}
                    <br />
                    {preschool.address.line2}
                  </address>
                </dd>
              </div>
            </dl>
            <SiteLink
              href={preschool.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tw:inline-flex tw:min-h-11 tw:items-center tw:font-medium tw:text-victory-blue tw:underline tw:underline-offset-4 tw:hover:text-victory-ink"
            >
              Open in Google Maps &rarr;
            </SiteLink>
          </div>
        </div>
      </SectionFrame>

      <SectionFrame id="preschool-social" tone="mist">
        <SectionHeading
          id="preschool-social"
          eyebrow="Connect Online"
          title="Follow Victory Preschool."
        >
          {preschool.ministryNote}
        </SectionHeading>

        <div className="tw:grid tw:gap-6 tw:md:grid-cols-3">
          {socialChannels.map((channel) => (
            <article
              key={channel.platform}
              className="tw:rounded-[28px] tw:bg-white tw:p-6 tw:md:p-8"
            >
              <p className="tw:mb-2 tw:font-label tw:text-xs tw:font-semibold tw:tracking-[0.16em] tw:text-victory-blue tw:uppercase">
                {channel.platform}
              </p>
              <h3 className="tw:mb-4 tw:font-heading tw:text-2xl tw:leading-tight tw:text-victory-ink">
                {channel.label}
              </h3>
              <SiteLink
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="tw:inline-flex tw:min-h-11 tw:items-center tw:font-medium tw:text-victory-blue tw:underline tw:underline-offset-4 tw:hover:text-victory-ink"
              >
                Visit {channel.platform} &rarr;
              </SiteLink>
            </article>
          ))}
        </div>
      </SectionFrame>
    </main>
  );
}
