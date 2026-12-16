/** @edit-guide /preschool/tuition/ — VPK and 2K/3K rates, then the non-discrimination note. Confirm mixed-age eligibility with the director. */
import { CallToAction } from "@/components/content/CallToAction";
import { SiteLink } from "@/components/navigation/SiteLink";
import { PreschoolActions } from "../../components/PreschoolActions";
import { PreschoolPage } from "../../components/PreschoolPage";
import { PreschoolSection } from "../../components/PreschoolSection";
import { images, preschool } from "../../config/program";
import styles from "./PreschoolTuitionPage.module.css";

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
        eyebrow="Compare programs"
        title="Tuition &amp; schedules"
        intro="Clear options for 4-year-old VPK and 2- and 3-year-old preschool, with the same caring school-day rhythm."
      >
        <div className={styles.grid}>
          <article className={`${styles.card} ${styles.cardFeatured}`}>
            <div className={styles.top}>
              <div>
                <p className={styles.eyebrow}>4-year-olds</p>
                <h3 className={styles.title}>VPK (4 year olds)</h3>
              </div>
              <p className={styles.price}>FREE Florida VPK</p>
            </div>

            <p className={styles.lead}>
              A free VPK morning for eligible 4-year-olds, with optional
              extended care for enrolled families.
            </p>

            <ul className={styles.list}>
              <li>Students must be 4 years old by September 1st.</li>
              <li>
                The VPK preschool day is 9:00 a.m.–12:15 p.m. Children may
                arrive as early as 8:45 a.m. and leave as late as 12:30 p.m. If
                a child exceeds this time frame, a $20.00 late fee applies.
              </li>
              <li>
                VPK is FREE to parents who sign up for Florida’s Voluntary
                Pre-Kindergarten program. Parents obtain a Certificate of
                Eligibility from the Early Learning Coalition of Duval County.
              </li>
              <li>
                Extended care is available for VPK students from 7 a.m.–6 p.m.;
                the cost is not covered by the VPK voucher outside VPK hours.
                Care is offered for no more than $50/day.{" "}
                <SiteLink
                  href="/preschool/contact/"
                  className={styles.inlineLink}
                >
                  Contact us
                </SiteLink>{" "}
                for Extended Day rates. One-week notice is required to use this
                optional service.
              </li>
            </ul>

            <p className={styles.note}>
              We do not currently accept School Readiness vouchers from the ELC.
              Students must be enrolled in the VPK or Preschool program to use
              Extended Care.
            </p>

            <div className={styles.footer}>
              <SiteLink href="/preschool/vpk/" className={styles.link}>
                VPK for 4-Year-Olds
              </SiteLink>
            </div>
          </article>

          <article id="preschool-tuition-2k3k" className={styles.card}>
            <div className={styles.top}>
              <div>
                <p className={styles.eyebrow}>2- and 3-year-olds</p>
                <h3 className={styles.title}>2K/3K</h3>
              </div>
              <p className={`${styles.price} ${styles.priceAlt}`}>
                $90/week starting rate
              </p>
            </div>

            <p className={styles.lead}>
              Flexible part-time and full-time preschool options for younger
              learners, with extended care available.
            </p>

            <ul className={styles.list}>
              <li>
                {preschool.earlyEligibility}{" "}
                <SiteLink href={preschool.phoneHref}>
                  Call {preschool.phone}
                </SiteLink>
                .
              </li>
              <li>
                The preschool day is 9:00 a.m.–12:15 p.m. Children may arrive as
                early as 8:45 a.m. and leave as late as 12:30 p.m. A $20.00 late
                fee applies after that.
              </li>
              <li>
                Options for part-time and full-time with extended care are
                available. Rates start at $90/week (two mornings/week).
              </li>
            </ul>

            <p className={styles.note}>
              We do not currently accept School Readiness vouchers from the ELC.{" "}
              <SiteLink
                href="/preschool/contact/"
                className={styles.inlineLink}
              >
                Contact us
              </SiteLink>{" "}
              for more information. Students must be enrolled in the VPK or
              Preschool program to use Extended Care.
            </p>

            <div className={styles.footer}>
              <SiteLink href="/preschool/3s/" className={styles.link}>
                Preschool for 2s &amp; 3s
              </SiteLink>
            </div>
          </article>
        </div>
      </PreschoolSection>

      <PreschoolSection
        id="preschool-tuition-note"
        tone="gray"
        eyebrow="Enrollment"
        title="Non-discrimination"
      >
        <div className={styles.disclosure}>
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
