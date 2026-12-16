/** @edit-guide /preschool/contact/ composition. Contact details, map URL and social links live in ../../config/program.ts. */
import { CallToAction } from "@/components/content/CallToAction";
import { SiteLink } from "@/components/navigation/SiteLink";
import { PreschoolActions } from "../../components/PreschoolActions";
import { PreschoolGrid } from "../../components/PreschoolGrid";
import { PreschoolPage } from "../../components/PreschoolPage";
import { PreschoolSection } from "../../components/PreschoolSection";
import { images, preschool } from "../../config/program";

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
    <PreschoolPage
      title="Contact Victory Preschool"
      eyebrow={preschool.shortName}
      intro="Questions about enrollment, tuition, or a visit? We would love to hear from you."
      image={images.sign}
      contact={false}
    >
      <PreschoolSection id="preschool-contact-details">
        <div className="preschool-faq-grid">
          <div>
            <h2>We look forward to hearing from you!</h2>
            <p>
              Please contact us with any questions or comments using the
              information below.
            </p>
            <p>{preschool.schoolHours}</p>
            <p>{preschool.extendedCare}</p>
            <PreschoolActions>
              <CallToAction href="/preschool/tour/">
                Request a Tour
              </CallToAction>
              <CallToAction href={preschool.emailHref}>Email Us</CallToAction>
            </PreschoolActions>
          </div>

          <div className="preschool-contact-card">
            <p className="preschool-eyebrow">{preschool.name}</p>
            <dl className="preschool-meta">
              <dt>Email</dt>
              <dd>
                <SiteLink href={preschool.emailHref}>
                  {preschool.email}
                </SiteLink>
              </dd>
              <dt>Telephone</dt>
              <dd>
                <SiteLink href={preschool.phoneHref}>
                  {preschool.phone}
                </SiteLink>
              </dd>
              <dt>Preschool Address</dt>
              <dd>
                <address>
                  {preschool.address.line1}
                  <br />
                  {preschool.address.line2}
                </address>
              </dd>
            </dl>
            <p>
              <SiteLink href={preschool.mapUrl} className="preschool-text-link">
                Open in Google Maps &rarr;
              </SiteLink>
            </p>
          </div>
        </div>
        <iframe
          className="preschool-map"
          loading="lazy"
          title="Map of Victory Lutheran Preschool in Jacksonville"
          src={preschool.mapEmbedUrl}
          referrerPolicy="no-referrer-when-downgrade"
        />
      </PreschoolSection>

      <PreschoolSection
        id="preschool-social"
        tone="gray"
        eyebrow="Connect Online"
        title="Follow Victory Preschool."
        intro={preschool.ministryNote}
      >
        <PreschoolGrid columns={3}>
          {socialChannels.map((channel) => (
            <article key={channel.platform} className="preschool-note">
              <p className="preschool-member-role">{channel.platform}</p>
              <h3>{channel.label}</h3>
              <p>
                <SiteLink
                  href={channel.href}
                  className="preschool-text-link"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit {channel.platform} &rarr;
                </SiteLink>
              </p>
            </article>
          ))}
        </PreschoolGrid>
      </PreschoolSection>
    </PreschoolPage>
  );
}
