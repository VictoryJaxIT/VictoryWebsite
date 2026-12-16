/** @edit-guide /preschool/handbook/ — handbook PDF document card with prominent open action and contact note. */
import { CallToAction } from "@/components/content/CallToAction";
import { SiteLink } from "@/components/navigation/SiteLink";
import { PreschoolPage } from "../../components/PreschoolPage";
import { PreschoolSection } from "../../components/PreschoolSection";
import { PreschoolActions } from "../../components/PreschoolActions";
import { images, preschool } from "../../config/program";

const HANDBOOK_PDF = "/assets/preschool/preschool-handbook.pdf";

export function PreschoolHandbookPage() {
  return (
    <PreschoolPage
      image={images.building}
      title="Preschool Handbook"
      eyebrow={preschool.shortName}
      intro="A guide to everyday life at Victory Preschool."
    >
      <PreschoolSection
        id="preschool-handbook-intro"
        eyebrow="Family Handbook"
        title="Victory Preschool Family Handbook"
      >
        <div className="preschool-grid preschool-grid--3">
          <article className="preschool-note">
            <h3>Getting started</h3>
            <p>Enrollment, tuition, fees and attendance requirements.</p>
          </article>
          <article className="preschool-note">
            <h3>In the classroom</h3>
            <p>Daily routines, behavior guidance and our Christian mission.</p>
          </article>
          <article className="preschool-note">
            <h3>Family support</h3>
            <p>
              Health and safety policies and how teachers communicate with
              families.
            </p>
          </article>
        </div>
        <p className="preschool-note">
          The handbook lists a previous director. For current staff and
          questions about enrollment or toilet training,{" "}
          <SiteLink href="/preschool/team/">
            see our team and contact the director
          </SiteLink>
          .
        </p>
        <PreschoolActions>
          <CallToAction href={HANDBOOK_PDF}>
            Open the Preschool Handbook (PDF)
          </CallToAction>
          <a className="button" href={HANDBOOK_PDF} download>
            Download PDF
          </a>
        </PreschoolActions>
      </PreschoolSection>

      <PreschoolSection
        id="preschool-handbook-contact"
        tone="gray"
        eyebrow="Questions?"
        title="We're happy to help."
      >
        <p>
          Questions about a policy? Contact the director at{" "}
          <SiteLink href={preschool.emailHref}>{preschool.email}</SiteLink> or{" "}
          <SiteLink href={preschool.phoneHref}>{preschool.phone}</SiteLink>.
        </p>
        <PreschoolActions>
          <CallToAction href="/preschool/tour/">Request a Tour</CallToAction>
          <CallToAction href="/preschool/contact/">Contact Us</CallToAction>
        </PreschoolActions>
      </PreschoolSection>
    </PreschoolPage>
  );
}
