/** @edit-guide /preschool/handbook/ — handbook PDF document card with prominent open action and contact note. */
import { CallToAction } from "@/components/content/CallToAction";
import { SiteLink } from "@/components/navigation/SiteLink";
import { PreschoolPage } from "../../components/PreschoolPage";
import { PreschoolSection } from "../../components/PreschoolSection";
import { PreschoolActions } from "../../components/PreschoolActions";
import { preschool } from "../../config/program";

const HANDBOOK_PDF = "/assets/preschool/preschool-handbook.pdf";

export function PreschoolHandbookPage() {
  return (
    <PreschoolPage
      title="Preschool Handbook"
      eyebrow={preschool.shortName}
      intro="Everything you need to know. Our family handbook explains daily routines, health and safety policies, tuition and attendance expectations, and how we partner with parents."
    >
      <PreschoolSection
        id="preschool-handbook-intro"
        eyebrow="Family Handbook"
        title="Victory Preschool Family Handbook"
      >
        <p>
          Our family handbook explains daily routines, health and safety
          policies, tuition and attendance expectations, and how we partner with
          parents. It covers enrollment, the daily schedule, health and safety
          policies, fees and attendance requirements, behavior guidance,
          communication channels, and our Christian mission.
        </p>
        <PreschoolActions>
          <CallToAction href={HANDBOOK_PDF}>
            Open the Preschool Handbook (PDF)
          </CallToAction>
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
