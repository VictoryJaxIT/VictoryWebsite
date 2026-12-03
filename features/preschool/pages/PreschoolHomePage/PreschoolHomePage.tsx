/** @edit-guide /preschool/ landing composition. Shared facts live in ../../config/program.ts; each program page owns its own content. */
import { PageHero } from "@/components/content/PageHero";
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { PhotoCard } from "@/components/content/PhotoCard";
import { ActionGroup } from "@/components/content/ActionGroup";
import { SiteLink } from "@/components/navigation/SiteLink";
import { pageHeroes } from "@/config/pageHeroes";
import { PreschoolSubnav } from "../../components/PreschoolSubnav";
import { PreschoolContact } from "../../components/PreschoolContact";
import { images, preschool } from "../../config/program";

const domains = ["Academic", "Emotional", "Social", "Physical", "Spiritual"];

export function PreschoolHomePage() {
  return (
    <main id="content">
      <PageHero
        title="Victory Lutheran Preschool"
        eyebrow={preschool.tagline}
        image={pageHeroes["/preschool/"].image}
      />
      <PreschoolSubnav />

      <SectionFrame id="preschool-welcome">
        <div className="tw:grid tw:items-center tw:gap-8 tw:md:grid-cols-2 tw:md:gap-12">
          <div>
            <p className="tw:mb-3 tw:font-label tw:text-sm tw:font-semibold tw:tracking-[0.14em] tw:text-victory-blue tw:uppercase">
              {preschool.addressLine}
            </p>
            <SectionHeading
              id="preschool-welcome"
              eyebrow="Lessons for Life and Eternity"
              title="A place to grow in every way."
            >
              Victory Preschool prepares children to experience success in
              school by developing appropriate academic skills, emotional
              management, social aptitude, physical dexterity, and spiritual
              values which focus on God’s love for them.
            </SectionHeading>
            <ul className="tw:mb-6 tw:flex tw:flex-wrap tw:gap-2">
              {domains.map((domain) => (
                <li
                  key={domain}
                  className="tw:rounded-full tw:bg-victory-mist tw:px-4 tw:py-2 tw:font-label tw:text-sm tw:font-semibold tw:tracking-wide tw:text-victory-blue"
                >
                  {domain}
                </li>
              ))}
            </ul>
            <p className="tw:mb-5 tw:leading-relaxed">
              Children learn through play, routine, and loving teachers who know
              each child by name. Every day includes Bible time and chapel,
              because the love of Jesus is the foundation of our entire program.
            </p>
            <ActionGroup
              primary={{ href: "/preschool/tour/", label: "Request a Tour" }}
              secondary={[
                { href: "/preschool/tuition/", label: "Tuition Rates" },
              ]}
            />
          </div>
          <div className="tw:overflow-hidden tw:rounded-[28px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images.program3s}
              alt="Preschool children learning together at Victory Lutheran Preschool"
              className="tw:h-full tw:w-full tw:object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </SectionFrame>

      <SectionFrame id="preschool-gallery" tone="mist">
        <div className="tw:grid tw:gap-4 tw:sm:grid-cols-2 tw:md:gap-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images.gallery1}
            alt="Victory Lutheran Preschool classroom"
            className="tw:w-full tw:rounded-[28px] tw:object-cover"
            loading="lazy"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images.gallery2}
            alt="Victory Lutheran Preschool students at play"
            className="tw:w-full tw:rounded-[28px] tw:object-cover"
            loading="lazy"
          />
        </div>
      </SectionFrame>

      <SectionFrame id="preschool-programs">
        <SectionHeading
          id="preschool-programs"
          eyebrow="Programs"
          title="Two classrooms, one loving ministry."
        >
          Choose the program that fits your child’s age and stage. Both programs
          are taught by experienced, faith-filled teachers.
        </SectionHeading>
        <div className="tw:grid tw:gap-6 tw:md:grid-cols-2 tw:md:gap-8">
          <PhotoCard
            title="Preschool for 2 & 3-Year-Olds"
            description="A tuition-based, hands-on program for active littles, with flexible part-time and full-time schedules and extended care."
            image={images.program3s}
            alt="Preschool program for 2 and 3 year olds"
            href="/preschool/3s/"
            label="Explore 2 & 3 Year Olds"
          />
          <PhotoCard
            title="VPK for 4-Year-Olds"
            description="Florida’s FREE Voluntary Pre-Kindergarten program for curious pre-kindergartners, taught by certified VPK teachers."
            image={images.programVpk}
            alt="VPK program for 4 year olds"
            href="/preschool/vpk/"
            label="Explore VPK"
          />
        </div>
        <p className="tw:mt-6 tw:mb-0">
          <SiteLink
            href={preschool.vpkStateUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tw:font-medium tw:text-victory-blue tw:underline tw:underline-offset-4"
          >
            Florida VPK program information (state site)
          </SiteLink>
        </p>
      </SectionFrame>

      <SectionFrame id="preschool-ministry" tone="mist">
        <div className="tw:grid tw:gap-8 tw:md:grid-cols-[1.2fr_1fr] tw:md:items-center tw:md:gap-12">
          <div>
            <SectionHeading
              id="preschool-ministry"
              eyebrow="Part of the Victory Family"
              title="A ministry of Victory Lutheran Church."
            >
              {preschool.ministryNote}
            </SectionHeading>
            <p className="tw:mb-5 tw:leading-relaxed">
              The{" "}
              <SiteLink
                href={preschool.welsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tw:text-victory-blue tw:underline tw:underline-offset-4"
              >
                Wisconsin Evangelical Lutheran Synod (WELS)
              </SiteLink>{" "}
              operates a network of more than 700 early childhood, elementary
              and high school ministries serving families across the United
              States and around the world. Families here also have access to
              Mornings with Mommy, our church’s play-and-learn ministry for
              infants through preschoolers.
            </p>
            <ActionGroup
              primary={{ href: "/mwm/", label: "Mornings with Mommy" }}
              secondary={[{ href: "/beliefs/", label: "What We Believe" }]}
            />
          </div>
          <div className="tw:rounded-[28px] tw:bg-white tw:p-6 tw:md:p-8">
            <p className="tw:mb-4 tw:font-label tw:text-xs tw:font-semibold tw:tracking-[0.16em] tw:text-victory-blue tw:uppercase">
              Parent review
            </p>
            <blockquote className="tw:mb-4 tw:text-lg tw:leading-relaxed tw:text-victory-ink">
              “I am so grateful to the Victory Lutheran Preschool. My daughter
              loves going to school, has learned so much, made new friends and
              has grown so much over the last year. The teachers are absolutely
              amazing.”
            </blockquote>
            <p className="tw:mb-5 tw:text-sm tw:text-victory-text">
              Bethany Scott, Google review, August 2026
            </p>
            <p className="tw:mb-0">
              <SiteLink
                href="/preschool/reviews/"
                className="tw:font-medium tw:text-victory-blue tw:underline tw:underline-offset-4"
              >
                Read our reviews
              </SiteLink>
            </p>
          </div>
        </div>
      </SectionFrame>

      <PreschoolContact />
    </main>
  );
}
