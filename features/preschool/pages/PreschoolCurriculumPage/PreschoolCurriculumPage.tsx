/** @edit-guide /preschool/curriculum/ — WEE Learn for VPK and HighScope for the 3s. Facts stay in this copy; images and links come from ../../config/program.ts. */
import { SiteLink } from "@/components/navigation/SiteLink";
import { PreschoolPage } from "../../components/PreschoolPage";
import { PreschoolSection } from "../../components/PreschoolSection";
import { PreschoolSplit } from "../../components/PreschoolSplit";
import { images, preschool } from "../../config/program";

const WEE_LEARN_FACT_SHEET = "/assets/preschool/wee-learn-fact-sheet.pdf";
const HIGHSCOPE_APPROACH = "https://highscope.org/curriculum/";

export function PreschoolCurriculumPage() {
  return (
    <PreschoolPage
      title="Curriculum"
      eyebrow={preschool.shortName}
      intro="Two research-based curricula, chosen for the way children actually learn: through play, relationships and purposeful exploration."
      image={images.program3s}
    >
      <PreschoolSection
        id="preschool-wee-learn"
        eyebrow="VPK (4-year-olds)"
        title="WEE Learn — Our Plan for Learning and Growing"
      >
        <PreschoolSplit image={images.weeLearn} alt="WEE Learn curriculum">
          <p>
            Victory Preschool VPK uses the WEE Learn curriculum. WEE Learn
            offers cognitive challenges to young children through individual and
            age-appropriate practices. The curriculum is built on concrete
            experiences and focuses on relationships, communication, and
            exploration of the environment.
          </p>
          <details className="preschool-disclosure">
            <summary>What children learn</summary>
            <p>
              WEE Learn provides systematic learning opportunities in language
              and early literacy, mathematics, science, social studies, the
              arts, physical development, and personal and social development.
              It is relevant to children’s everyday experiences and highlights
              the family’s role in linking a child’s early experiences to the
              world around them.
            </p>
          </details>
          <p>
            <SiteLink
              href={WEE_LEARN_FACT_SHEET}
              target="_blank"
              rel="noopener noreferrer"
            >
              WEE Learn fact sheet (PDF)
            </SiteLink>
          </p>
        </PreschoolSplit>
      </PreschoolSection>

      <PreschoolSection
        tone="gray"
        id="preschool-highscope"
        eyebrow="2 & 3-year-olds"
        title="HighScope — Active Learning for Active 3s"
      >
        <PreschoolSplit
          reverse
          image={images.highScope}
          alt="HighScope active learning wheel"
        >
          <p>
            The curriculum for Victory Preschool’s 3-year-olds is based on
            HighScope. Play-based, child-centered, and grounded in research,
            HighScope features active learning at its core. Children are guided
            to explore, interact, and exercise their creative imagination
            through purposeful play.
          </p>
          <details className="preschool-disclosure">
            <summary>How teachers guide play</summary>
            <p>
              Well-prepared teachers support and extend each child’s learning
              based on developmental levels, so children enter school ready and
              eager to learn. Our goal is to ignite children’s interest in
              learning by creating an environment that encourages them to
              explore materials and interact with adults and peers. We support
              early learners as they make decisions, build academic skills,
              develop socially and emotionally, and become part of a classroom
              community.
            </p>
          </details>
          <p>
            <SiteLink
              href={HIGHSCOPE_APPROACH}
              target="_blank"
              rel="noopener noreferrer"
            >
              HighScope approach
            </SiteLink>
          </p>
        </PreschoolSplit>
      </PreschoolSection>
    </PreschoolPage>
  );
}
