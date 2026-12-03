/** @edit-guide /preschool/family-resources/ — curated external links for parents in four groups. */
import { PageHero } from "@/components/content/PageHero";
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { pageHeroes } from "@/config/pageHeroes";
import { PreschoolSubnav } from "../../components/PreschoolSubnav";
import { PreschoolContact } from "../../components/PreschoolContact";

type ResourceLink = { label: string; href: string };
type ResourceGroup = { title: string; links: ResourceLink[] };

const resourceGroups: ResourceGroup[] = [
  {
    title: "Spiritual Parenting",
    links: [
      {
        label: "Forward in Christ Parent Conversations",
        href: "https://forwardinchrist.net/series/parent-conversations/",
      },
      {
        label: "Weekly Family Devotions",
        href: "https://wels.net/category/devotions/family-devotions/",
      },
      {
        label: "Heart to Heart Parent Conversations (text)",
        href: "https://forwardinchrist.net/category/parent-conversations/",
      },
      {
        label: "Heart to Heart Parent Conversations (video)",
        href: "https://vimeo.com/showcase/3305246",
      },
      {
        label: "Heart to Heart Parent Conversations (podcast)",
        href: "https://forwardinchrist.net/podcasts/",
      },
      {
        label: "5 to Thrive (parent & educator podcast)",
        href: "https://www.5tothrive.net/podcast",
      },
    ],
  },
  {
    title: "Local Parenting Resources",
    links: [
      {
        label: "Parent Pages (Florida Division of Early Learning)",
        href: "https://www.fldoe.org/schools/early-learning/parents/parent-pages.stml",
      },
    ],
  },
  {
    title: "Early Childhood FAQs",
    links: [
      {
        label: "What Your Child Needs to Know to Be Ready for Kindergarten",
        href: "/assets/preschool/resources/kindergarten-readiness.pdf",
      },
      {
        label: "A Timeline for a Smooth Transition to Kindergarten",
        href: "/assets/preschool/resources/smooth-transition-to-kindergarten.pdf",
      },
      {
        label: "For Children Starting Kindergarten, Transition Matters!",
        href: "/assets/preschool/resources/transition-matters.pdf",
      },
      {
        label:
          "Florida Early Learning: Developmental Resources for Preschool Families",
        href: "http://www.floridaearlylearning.com/parents/family-resources",
      },
    ],
  },
  {
    title: "Recent Blog Posts from NAEYC",
    links: [
      {
        label:
          "Families, Lay Your Burdens Down: Supporting Your Children",
        href: "https://www.naeyc.org/resources/blog/families-lay-your-burdens-down",
      },
      {
        label: "Why Making Mistakes Now May Benefit Us Later",
        href: "https://www.naeyc.org/resources/blog/mistakes-now-benefits-later",
      },
      {
        label:
          "Playing, Exploring, and Discovering with Chores at Home",
        href: "https://www.naeyc.org/resources/blog/playing-exploring-and-discovering-chores-home",
      },
      {
        label:
          "Have It Both Ways: Using Children's Science Apps to Support Hands-on and Digital Learning",
        href: "https://www.naeyc.org/resources/blog/have-it-both-ways",
      },
    ],
  },
];

export function PreschoolFamilyResourcesPage() {
  return (
    <main id="content">
      <PageHero
        title="Family Resources"
        image={pageHeroes["/preschool/family-resources/"].image}
      />
      <PreschoolSubnav />

      <SectionFrame id="preschool-resources-intro">
        <SectionHeading
          id="preschool-resources-intro"
          eyebrow="For Parents"
          title="Helpful links for families."
        >
          Helpful links for parents, curated by Victory Preschool.
        </SectionHeading>
      </SectionFrame>

      <SectionFrame id="preschool-resources-groups" tone="mist">
        <div className="tw:grid tw:gap-8 tw:md:grid-cols-2 tw:md:gap-10">
          {resourceGroups.map((group) => (
            <div
              key={group.title}
              className="tw:rounded-[28px] tw:bg-white tw:p-6 tw:md:p-8"
            >
              <h2 className="tw:mb-4 tw:font-heading tw:text-2xl tw:text-victory-ink">
                {group.title}
              </h2>
              <ul className="tw:space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tw:font-medium tw:text-victory-blue tw:underline tw:underline-offset-4 tw:hover:text-victory-ink tw:leading-snug"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </SectionFrame>

      <PreschoolContact tone="white" />
    </main>
  );
}
