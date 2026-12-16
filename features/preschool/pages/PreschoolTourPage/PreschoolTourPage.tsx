/** @edit-guide /preschool/tour/ composition. Tour embed URL and contact facts live in ../../config/program.ts. */
import { CallToAction } from "@/components/content/CallToAction";
import { SiteLink } from "@/components/navigation/SiteLink";
import { PreschoolActions } from "../../components/PreschoolActions";
import { PreschoolPage } from "../../components/PreschoolPage";
import { PreschoolSection } from "../../components/PreschoolSection";
import { images, preschool } from "../../config/program";

export function PreschoolTourPage() {
  return (
    <PreschoolPage
      title="Request a Tour"
      eyebrow={preschool.shortName}
      intro="The best way to get to know Victory Preschool is to visit. Complete the form below and we will schedule a time that fits your family."
      image={images.building}
    >
      <PreschoolSection id="preschool-tour-form">
        <p>
          Prefer a separate window?{" "}
          <SiteLink
            href={preschool.tourEmbedUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open the tour request form
          </SiteLink>
          .
        </p>
        <iframe
          src={preschool.tourEmbedUrl}
          title="Victory Preschool tour request form"
          loading="lazy"
          className="preschool-embed"
        />
      </PreschoolSection>

      <PreschoolSection
        id="preschool-tour-contact"
        tone="gray"
        eyebrow="Direct Contact"
        title="Prefer to talk with us?"
        intro={`Call ${preschool.phone} or email ${preschool.email}. We are happy to schedule a visit that fits your family.`}
      >
        <div className="preschool-note">
          <p>
            <strong>{preschool.name}</strong>
          </p>
          <address>
            <SiteLink href={preschool.mapUrl}>
              {preschool.address.line1}
              <br />
              {preschool.address.line2}
            </SiteLink>
          </address>
          <p>
            <strong>Phone:</strong>{" "}
            <SiteLink href={preschool.phoneHref}>{preschool.phone}</SiteLink>
          </p>
          <p>
            <strong>Email:</strong>{" "}
            <SiteLink href={preschool.emailHref}>{preschool.email}</SiteLink>
          </p>
        </div>
        <PreschoolActions>
          <CallToAction href={preschool.phoneHref}>
            Call {preschool.phone}
          </CallToAction>
          <CallToAction href={preschool.emailHref}>Email Director</CallToAction>
          <CallToAction href="/preschool/contact/">
            Contact &amp; Directions
          </CallToAction>
        </PreschoolActions>
      </PreschoolSection>
    </PreschoolPage>
  );
}
