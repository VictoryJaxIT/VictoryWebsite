/** @edit-guide /preschool/ landing composition. Shared facts live in ../../config/program.ts; each program page owns its own content. */
import { CallToAction } from "@/components/content/CallToAction";
import { SiteLink } from "@/components/navigation/SiteLink";
import { PreschoolPage } from "../../components/PreschoolPage";
import { PreschoolSection } from "../../components/PreschoolSection";
import { PreschoolGrid } from "../../components/PreschoolGrid";
import { PreschoolCard } from "../../components/PreschoolCard";
import { PreschoolSplit } from "../../components/PreschoolSplit";
import { PreschoolActions } from "../../components/PreschoolActions";
import { images, preschool } from "../../config/program";

import styles from "./growth.module.css";

const domains = [
  {
    label: "Academic",
    path: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  },
  { label: "Emotional", path: "M12 21 3.8 13C-2 6 7 0 12 7c5-7 14-1 8.2 6Z" },
  {
    label: "Social",
    path: "M12 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM1 21v-1a7 6 0 0 1 14 0v1M16 4a4 4 0 0 1 0 8m2 3q5 1 5 6",
  },
  {
    label: "Physical",
    path: "M17 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM4 10l4-3 5 1 4 4h4M13 8l-4 6 6 2 1 6M9 14l-3 5H2",
  },
  { label: "Spiritual", path: "M10 2h4v5h6v4h-6v11h-4V11H4V7h6Z" },
];

export function PreschoolHomePage() {
  return (
    <PreschoolPage
      title={preschool.name}
      eyebrow={preschool.tagline}
      image={images.hero}
      heroAction={
        <SiteLink
          href="/preschool/tour/"
          className="tw:inline-flex tw:items-center tw:gap-5 tw:px-[25px] tw:py-[13px] tw:rounded-[30px] tw:no-underline tw:text-[16px] tw:font-semibold tw:bg-victory-gold tw:text-[#172e3f] tw:hover:bg-[#ffd181] tw:hover:text-[#172e3f]"
        >
          Request a Tour <span aria-hidden="true">→</span>
        </SiteLink>
      }
    >
      <PreschoolSection
        id="preschool-welcome"
        eyebrow="Lessons for Life and Eternity"
        title="A place to grow in every way."
        intro="Victory Preschool prepares children to experience success in school by developing appropriate academic skills, emotional management, social aptitude, physical dexterity, and spiritual values which focus on God’s love for them."
      >
        <PreschoolSplit
          image={images.program3s}
          alt="Preschool children learning together at Victory Lutheran Preschool"
        >
          <ul className={styles.growth} aria-label="Five areas of growth">
            {domains.map(({ label, path }) => (
              <li key={label}>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d={path} />
                </svg>
                {label}
              </li>
            ))}
          </ul>
          <p>
            Children learn through play, routine, and loving teachers who know
            each child by name. Every day includes Bible time and chapel,
            because the love of Jesus is the foundation of our entire program.
          </p>
          <PreschoolActions>
            <CallToAction href="/preschool/tuition/">
              Tuition Rates
            </CallToAction>
          </PreschoolActions>
        </PreschoolSplit>

        <PreschoolGrid columns={2}>
          <figure className="preschool-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images.gallery1}
              alt="Victory Lutheran Preschool classroom"
              loading="lazy"
            />
          </figure>
          <figure className="preschool-figure">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images.gallery2}
              alt="Victory Lutheran Preschool students at play"
              loading="lazy"
            />
          </figure>
        </PreschoolGrid>
      </PreschoolSection>

      <PreschoolSection
        id="preschool-programs"
        tone="gray"
        eyebrow="Programs"
        title="Two classrooms, one loving ministry."
        intro="Choose the program that fits your child’s age and stage. Both programs are taught by experienced, faith-filled teachers."
      >
        <PreschoolGrid columns={2}>
          <PreschoolCard
            badge="Ages 2 & 3"
            title="Preschool for 2 & 3-Year-Olds"
            image={images.science}
            alt="Preschool program for 2 and 3 year olds"
            href="/preschool/3s/"
            linkLabel="Explore 2 & 3 Year Olds"
          >
            <p>
              A tuition-based, hands-on program for active littles, with
              flexible part-time and full-time schedules and extended care.
            </p>
          </PreschoolCard>
          <PreschoolCard
            badge="Age 4"
            title="Voluntary Pre-Kindergarten"
            image={images.programVpk}
            alt="VPK program for 4 year olds"
            href="/preschool/vpk/"
            linkLabel="Explore VPK"
          >
            <p>
              Florida offers free VPK for four-year-olds. Certified VPK teachers
              help children get ready for kindergarten.
            </p>
          </PreschoolCard>
        </PreschoolGrid>
        <p>
          <SiteLink
            href={preschool.vpkStateUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Florida VPK program information (state site)
          </SiteLink>
        </p>
      </PreschoolSection>

      <PreschoolSection
        id="preschool-ministry"
        eyebrow="Part of the Victory Family"
        title="A ministry of Victory Lutheran Church."
        intro={preschool.ministryNote}
      >
        <PreschoolGrid columns={2}>
          <div>
            <p>
              The{" "}
              <SiteLink
                href={preschool.welsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Wisconsin Evangelical Lutheran Synod (WELS)
              </SiteLink>{" "}
              operates a network of more than 700 early childhood, elementary
              and high school ministries serving families across the United
              States and around the world. Families here also have access to
              Mornings with Mommy, our church’s play-and-learn ministry for
              infants through preschoolers.
            </p>
            <PreschoolActions>
              <CallToAction href="/mwm/">Mornings with Mommy</CallToAction>
              <CallToAction href="/beliefs/">What We Believe</CallToAction>
            </PreschoolActions>
          </div>

          <figure className={styles.quote}>
            <blockquote>
              “I am so grateful to the Victory Lutheran Preschool. My daughter
              Evelyn loves going to school, has learned so much, made new
              friends and has grown so much over the last year. The teachers are
              absolutely amazing. So thankful this was our first school
              experience and it has been so incredible.”
            </blockquote>
            <figcaption>
              Bethany Scott &middot; Google review, August 2026
            </figcaption>
            <p>
              <SiteLink href="/preschool/reviews/">Read our reviews</SiteLink>
            </p>
          </figure>
        </PreschoolGrid>
      </PreschoolSection>
    </PreschoolPage>
  );
}
