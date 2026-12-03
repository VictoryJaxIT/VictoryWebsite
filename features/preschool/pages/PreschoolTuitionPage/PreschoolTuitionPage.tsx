/** @edit-guide /preschool/tuition/ — VPK and 2K/3K rates, then the non-discrimination note. Fees and rules match the source copy. */
import { PageHero } from "@/components/content/PageHero";
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionGroup } from "@/components/content/ActionGroup";
import { SiteLink } from "@/components/navigation/SiteLink";
import { pageHeroes } from "@/config/pageHeroes";
import { PreschoolSubnav } from "../../components/PreschoolSubnav";

const textLink =
  "tw:font-medium tw:text-victory-blue tw:underline tw:underline-offset-4";

const highlight =
  "tw:mb-6 tw:inline-block tw:rounded-full tw:bg-victory-gold tw:px-5 tw:py-3 tw:font-heading tw:text-2xl tw:leading-tight tw:text-victory-ink tw:md:text-3xl";

export function PreschoolTuitionPage() {
  return (
    <main id="content">
      <PageHero
        title="Tuition Rates"
        image={pageHeroes["/preschool/tuition/"].image}
      />
      <PreschoolSubnav />

      <SectionFrame id="preschool-tuition-vpk" tone="white">
        <SectionHeading
          id="preschool-tuition-vpk"
          eyebrow="4-year-olds"
          title="VPK (4 year olds)"
        />
        <p className={highlight}>FREE Florida VPK</p>
        <div className="tw:max-w-3xl tw:space-y-4">
          <p className="tw:mb-0 tw:text-lg tw:leading-relaxed tw:text-victory-text">
            Students must be 4 years old by September 1st. The VPK preschool day
            is 9:00 a.m.–12:15 p.m. Children may arrive as early as 8:45 a.m.
            and leave as late as 12:30 p.m. If a child exceeds this time frame, a
            $20.00 late fee applies.
          </p>
          <p className="tw:mb-0 tw:text-lg tw:leading-relaxed tw:text-victory-text">
            VPK is FREE to parents who sign up for Florida’s Voluntary
            Pre-Kindergarten program. Parents obtain a Certificate of Eligibility
            from the Early Learning Coalition of Duval County.
          </p>
          <p className="tw:mb-0 tw:text-lg tw:leading-relaxed tw:text-victory-text">
            Extended care is available for VPK students from 7 a.m.–6 p.m.; the
            cost is not covered by the VPK voucher outside VPK hours. Care is
            offered for no more than $50/day.{" "}
            <SiteLink href="/preschool/contact/" className={textLink}>
              Contact us
            </SiteLink>{" "}
            for Extended Day rates. One-week notice is required to use this
            optional service.
          </p>
          <p className="tw:mb-0 tw:text-lg tw:leading-relaxed tw:text-victory-text">
            We do not currently accept School Readiness vouchers from the ELC.
            Students must be enrolled in the VPK or Preschool program to use
            Extended Care.
          </p>
        </div>
        <p className="tw:mt-6 tw:mb-0">
          <SiteLink href="/preschool/vpk/" className={textLink}>
            VPK for 4-Year-Olds
          </SiteLink>
        </p>
      </SectionFrame>

      <SectionFrame id="preschool-tuition-2k3k" tone="mist">
        <SectionHeading
          id="preschool-tuition-2k3k"
          eyebrow="2- and 3-year-olds"
          title="2K/3K"
        />
        <p className={highlight}>$90/week starting rate</p>
        <div className="tw:max-w-3xl tw:space-y-4">
          <p className="tw:mb-0 tw:text-lg tw:leading-relaxed tw:text-victory-text">
            Students must be 3 years old by September 1st and potty-trained to be
            in the 3K-only classroom. Students who turn 2 by September 1st and/or
            are not potty-trained are welcomed into the 2K classroom, even if 3
            years old.
          </p>
          <p className="tw:mb-0 tw:text-lg tw:leading-relaxed tw:text-victory-text">
            The preschool day is 9:00 a.m.–12:15 p.m. Children may arrive as
            early as 8:45 a.m. and leave as late as 12:30 p.m. A $20.00 late fee
            applies after that.
          </p>
          <p className="tw:mb-0 tw:text-lg tw:leading-relaxed tw:text-victory-text">
            Options for part-time and full-time with extended care are available.
            Rates start at $90/week (two mornings/week).
          </p>
          <p className="tw:mb-0 tw:text-lg tw:leading-relaxed tw:text-victory-text">
            We do not currently accept School Readiness vouchers from the ELC.{" "}
            <SiteLink href="/preschool/contact/" className={textLink}>
              Contact us
            </SiteLink>{" "}
            for more information. Students must be enrolled in the VPK or
            Preschool program to use Extended Care.
          </p>
        </div>
        <p className="tw:mt-6 tw:mb-0">
          <SiteLink href="/preschool/3s/" className={textLink}>
            Preschool for 2s & 3s
          </SiteLink>
        </p>
      </SectionFrame>

      <SectionFrame id="preschool-tuition-note" tone="white">
        <SectionHeading
          id="preschool-tuition-note"
          eyebrow="Enrollment"
          title="Non-discrimination"
        />
        <aside className="tw:mb-8 tw:max-w-3xl tw:rounded-[28px] tw:border tw:border-[#dbe6f5] tw:bg-victory-mist tw:p-6 tw:md:p-8">
          <p className="tw:mb-0 tw:text-base tw:leading-relaxed tw:text-victory-text">
            All children of the proper age can attend our program regardless of
            sex, color, race, ethnic origin, disability, or religion. We reserve
            the right not to accept, or to ask for withdrawal of, any child who
            is unable to participate fully in our program because of our
            facilities, groupings, or maturation. Every effort will be made to
            meet each child’s individual need.
          </p>
        </aside>
        <ActionGroup
          primary={{ href: "/preschool/tour/", label: "Request a Tour" }}
          secondary={[{ href: "/preschool/contact/", label: "Contact" }]}
          supporting={[
            { href: "/preschool/vpk/", label: "VPK for 4-Year-Olds" },
            { href: "/preschool/3s/", label: "Preschool for 2s & 3s" },
          ]}
        />
      </SectionFrame>
    </main>
  );
}
