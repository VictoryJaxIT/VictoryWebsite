/** @edit-guide /preschool/tuition/ — VPK and 2K/3K rates, then the non-discrimination note. Fees and rules match the source copy. */
import { CallToAction } from "@/components/content/CallToAction";
import { SiteLink } from "@/components/navigation/SiteLink";
import { PreschoolActions } from "../../components/PreschoolActions";
import { PreschoolPage } from "../../components/PreschoolPage";
import { PreschoolSection } from "../../components/PreschoolSection";
import { images } from "../../config/program";

export function PreschoolTuitionPage() {
  return (
    <PreschoolPage
      title="Tuition Rates"
      eyebrow="Enrollment"
      intro="Victory Preschool offers flexible part-time and full-time schedules for VPK and 2K/3K families."
      image={images.building}
    >
      <PreschoolSection
        id="preschool-tuition-vpk"
        eyebrow="4-year-olds"
        title="VPK (4 year olds)"
      >
        <p className="preschool-highlight">FREE Florida VPK</p>
        <p>
          Students must be 4 years old by September 1st. The VPK preschool day
          is 9:00 a.m.–12:15 p.m. Children may arrive as early as 8:45 a.m. and
          leave as late as 12:30 p.m. If a child exceeds this time frame, a
          $20.00 late fee applies.
        </p>
        <p>
          VPK is FREE to parents who sign up for Florida’s Voluntary
          Pre-Kindergarten program. Parents obtain a Certificate of Eligibility
          from the Early Learning Coalition of Duval County.
        </p>
        <p>
          Extended care is available for VPK students from 7 a.m.–6 p.m.; the
          cost is not covered by the VPK voucher outside VPK hours. Care is
          offered for no more than $50/day.{" "}
          <SiteLink href="/preschool/contact/" className="preschool-text-link">
            Contact us
          </SiteLink>{" "}
          for Extended Day rates. One-week notice is required to use this
          optional service.
        </p>
        <p>
          We do not currently accept School Readiness vouchers from the ELC.
          Students must be enrolled in the VPK or Preschool program to use
          Extended Care.
        </p>
        <p>
          <SiteLink href="/preschool/vpk/" className="preschool-text-link">
            VPK for 4-Year-Olds
          </SiteLink>
        </p>
      </PreschoolSection>

      <PreschoolSection
        id="preschool-tuition-2k3k"
        tone="gray"
        eyebrow="2- and 3-year-olds"
        title="2K/3K"
      >
        <p className="preschool-highlight">$90/week starting rate</p>
        <p>
          Students must be 3 years old by September 1st and potty-trained to be
          in the 3K-only classroom. Students who turn 2 by September 1st and/or
          are not potty-trained are welcomed into the 2K classroom, even if 3
          years old.
        </p>
        <p>
          The preschool day is 9:00 a.m.–12:15 p.m. Children may arrive as early
          as 8:45 a.m. and leave as late as 12:30 p.m. A $20.00 late fee applies
          after that.
        </p>
        <p>
          Options for part-time and full-time with extended care are available.
          Rates start at $90/week (two mornings/week).
        </p>
        <p>
          We do not currently accept School Readiness vouchers from the ELC.{" "}
          <SiteLink href="/preschool/contact/" className="preschool-text-link">
            Contact us
          </SiteLink>{" "}
          for more information. Students must be enrolled in the VPK or
          Preschool program to use Extended Care.
        </p>
        <p>
          <SiteLink href="/preschool/3s/" className="preschool-text-link">
            Preschool for 2s &amp; 3s
          </SiteLink>
        </p>
      </PreschoolSection>

      <PreschoolSection
        id="preschool-tuition-note"
        eyebrow="Enrollment"
        title="Non-discrimination"
      >
        <div className="preschool-note">
          <p>
            All children of the proper age can attend our program regardless of
            sex, color, race, ethnic origin, disability, or religion. We reserve
            the right not to accept, or to ask for withdrawal of, any child who
            is unable to participate fully in our program because of our
            facilities, groupings, or maturation. Every effort will be made to
            meet each child’s individual need.
          </p>
        </div>
        <PreschoolActions>
          <CallToAction href="/preschool/tour/">Request a Tour</CallToAction>
          <CallToAction href="/preschool/contact/">Contact</CallToAction>
          <CallToAction href="/preschool/vpk/">
            VPK for 4-Year-Olds
          </CallToAction>
          <CallToAction href="/preschool/3s/">
            Preschool for 2s &amp; 3s
          </CallToAction>
        </PreschoolActions>
      </PreschoolSection>
    </PreschoolPage>
  );
}
