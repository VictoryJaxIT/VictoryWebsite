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

const domains = [
  "Academic",
  "Emotional",
  "Social",
  "Physical",
  "Spiritual",
];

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
            <SectionHeading
              id="preschool-welcome"
              eyebrow="Lessons for Life and Eternity"
              title="A place to grow in every way."
            >
              Victory Preschool prepares children to experience success in school
              by developing appropriate academic skills, emotional management,
              social aptitude, physical dexterity, and spiritual values which
              focus on God’s love for them.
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
              secondary={[{ href: "/preschool/tuition/", label: "Tuition Rates" }]}
            />
          </div>
          <div className="tw:overflow-hidden tw:rounded-[28px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images.science}
              alt="Children exploring a hands-on science activity at Victory Preschool"
              className="tw:h-full tw:w-full tw:object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </SectionFrame>

      <SectionFrame id="preschool-programs" tone="mist">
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
            title="Preschool for 2s & 3s (2K & 3K)"
            description="A tuition-based, hands-on program for active littles, with flexible part-time and full-time schedules and extended care."
            image={images.science}
            alt="Preschool science activity"
            href="/preschool/3s/"
            label="Explore 2K & 3K"
          />
          <PhotoCard
            title="VPK for 4-Year-Olds"
            description="Florida’s FREE Voluntary Pre-Kindergarten program for curious pre-kindergartners, taught by certified VPK teachers."
            image={images.vpk}
            alt="VPK students in the garden"
            href="/preschool/vpk/"
            label="Explore VPK"
          />
        </div>
      </SectionFrame>

      <SectionFrame id="preschool-ministry">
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
              Families at Victory Preschool also have access to Mornings with
              Mommy, our church’s play-and-learn ministry for infants through
              preschoolers, and to the wider life of Victory Lutheran Church.
            </p>
            <ActionGroup
              primary={{ href: "/mwm/", label: "Mornings with Mommy" }}
              secondary={[{ href: "/beliefs/", label: "What We Believe" }]}
            />
          </div>
          <div className="tw:rounded-[28px] tw:bg-victory-mist tw:p-6 tw:md:p-8">
            <h3 className="tw:mb-3 tw:text-2xl tw:text-victory-ink">
              Read our reviews
            </h3>
            <p className="tw:mb-4 tw:leading-relaxed">
              Parents share what Victory Preschool has meant to their families.
              Visit our Facebook page to read reviews and see classroom moments.
            </p>
            <p className="tw:mb-0">
              <SiteLink
                href={preschool.facebook}
                className="tw:font-medium tw:text-victory-blue tw:underline tw:underline-offset-4"
              >
                Victory Lutheran Preschool on Facebook
              </SiteLink>
            </p>
          </div>
        </div>
      </SectionFrame>

      <PreschoolContact />
    </main>
  );
}
