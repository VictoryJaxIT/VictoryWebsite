/** @edit-guide /preschool/curriculum/ — WEE Learn (VPK) and HighScope (3s). Facts stay in the source copy; images live in ../../config/program.ts. */
import { PageHero } from "@/components/content/PageHero";
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { SiteLink } from "@/components/navigation/SiteLink";
import { pageHeroes } from "@/config/pageHeroes";
import { PreschoolSubnav } from "../../components/PreschoolSubnav";
import { images } from "../../config/program";

const WEE_LEARN_FACT_SHEET = "/assets/preschool/wee-learn-fact-sheet.pdf";
const HIGHSCOPE_APPROACH = "https://highscope.org/our-practice/our-approach/";

const textLink =
  "tw:font-medium tw:text-victory-blue tw:underline tw:underline-offset-4";

export function PreschoolCurriculumPage() {
  return (
    <main id="content">
      <PageHero
        title="Curriculum"
        image={pageHeroes["/preschool/curriculum/"].image}
      />
      <PreschoolSubnav />

      <SectionFrame id="preschool-wee-learn" tone="white">
        <div className="tw:grid tw:items-center tw:gap-8 tw:md:grid-cols-2 tw:md:gap-12">
          <div>
            <SectionHeading
              id="preschool-wee-learn"
              eyebrow="VPK"
              title="WEE Learn — Our Plan for Learning and Growing"
            >
              Victory Preschool VPK uses the WEE Learn curriculum. WEE Learn
              offers cognitive challenges to young children through individual
              and age-appropriate practices. The curriculum is built on concrete
              experiences and focuses on relationships, communication, and
              exploration of the environment. WEE Learn provides systematic
              learning opportunities in language and early literacy, mathematics,
              science, social studies, the arts, physical development, and
              personal and social development. It is relevant to children’s
              everyday experiences and highlights the family’s role in linking a
              child’s early experiences to the world around them.
            </SectionHeading>
            <p className="tw:mb-0">
              <SiteLink
                href={WEE_LEARN_FACT_SHEET}
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                WEE Learn fact sheet
              </SiteLink>
            </p>
          </div>
          <div className="tw:flex tw:items-center tw:justify-center tw:overflow-hidden tw:rounded-[28px] tw:bg-victory-mist tw:p-6 tw:md:p-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images.weeLearn}
              alt="WEE Learn logo"
              className="tw:h-auto tw:w-full tw:object-contain"
              loading="lazy"
            />
          </div>
        </div>
      </SectionFrame>

      <SectionFrame id="preschool-highscope" tone="mist">
        <div className="tw:grid tw:items-center tw:gap-8 tw:md:grid-cols-2 tw:md:gap-12">
          <div className="tw:md:order-2">
            <SectionHeading
              id="preschool-highscope"
              eyebrow="3-year-olds"
              title="HighScope — Active Learning for Active 3s"
            >
              The curriculum for Victory Preschool’s 3-year-olds is based on
              HighScope. Play-based, child-centered, and grounded in research,
              HighScope features active learning at its core. Children are
              guided to explore, interact, and exercise their creative
              imagination through purposeful play. Well-prepared teachers support
              and extend each child’s learning based on developmental levels, so
              children enter school ready and eager to learn. Our goal is to
              ignite children’s interest in learning by creating an environment
              that encourages them to explore materials and interact with adults
              and peers. We support early learners as they make decisions, build
              academic skills, develop socially and emotionally, and become part
              of a classroom community.
            </SectionHeading>
            <p className="tw:mb-0">
              <SiteLink
                href={HIGHSCOPE_APPROACH}
                target="_blank"
                rel="noopener noreferrer"
                className={textLink}
              >
                HighScope approach
              </SiteLink>
            </p>
          </div>
          <div className="tw:flex tw:items-center tw:justify-center tw:overflow-hidden tw:rounded-[28px] tw:bg-white tw:p-6 tw:md:order-1 tw:md:p-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images.highScope}
              alt="HighScope active learning wheel"
              className="tw:h-auto tw:w-full tw:object-contain"
              loading="lazy"
            />
          </div>
        </div>
      </SectionFrame>
    </main>
  );
}
