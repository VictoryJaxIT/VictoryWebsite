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

const domains = ["Academic", "Emotional", "Social", "Physical", "Spiritual"];

export function PreschoolHomePage() {
  return (
    <PreschoolPage
      title={preschool.name}
      eyebrow={preschool.tagline}
      image={images.hero}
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
          <p>{domains.join(" · ")}</p>
          <p>
            Children learn through play, routine, and loving teachers who know
            each child by name. Every day includes Bible time and chapel,
            because the love of Jesus is the foundation of our entire program.
          </p>
          <PreschoolActions>
            <CallToAction href="/preschool/tour/">Request a Tour</CallToAction>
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
            title="Preschool for 2 & 3-Year-Olds"
            image={images.program3s}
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
            title="VPK for 4-Year-Olds"
            image={images.programVpk}
            alt="VPK program for 4 year olds"
            href="/preschool/vpk/"
            linkLabel="Explore VPK"
          >
            <p>
              Florida’s FREE Voluntary Pre-Kindergarten program for curious
              pre-kindergartners, taught by certified VPK teachers.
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

          <PreschoolCard title="Parent review">
            <blockquote>
              “I am so grateful to the Victory Lutheran Preschool. My daughter
              loves going to school, has learned so much, made new friends and
              has grown so much over the last year. The teachers are absolutely
              amazing.”
            </blockquote>
            <p>Bethany Scott, Google review, August 2026</p>
            <p>
              <SiteLink href="/preschool/reviews/">Read our reviews</SiteLink>
            </p>
          </PreschoolCard>
        </PreschoolGrid>
      </PreschoolSection>
    </PreschoolPage>
  );
}
