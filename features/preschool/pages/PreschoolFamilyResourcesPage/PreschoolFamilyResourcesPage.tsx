/** @edit-guide /preschool/family-resources/ — curated external links for parents in four groups. */
import { SiteLink } from "@/components/navigation/SiteLink";
import { PreschoolPage } from "../../components/PreschoolPage";
import { PreschoolSection } from "../../components/PreschoolSection";
import { PreschoolGrid } from "../../components/PreschoolGrid";
import { PreschoolCard } from "../../components/PreschoolCard";
import { preschool } from "../../config/program";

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
        label: "Families, Lay Your Burdens Down: Supporting Your Children",
        href: "https://www.naeyc.org/resources/blog/families-lay-your-burdens-down",
      },
      {
        label: "Why Making Mistakes Now May Benefit Us Later",
        href: "https://www.naeyc.org/resources/blog/mistakes-now-benefits-later",
      },
      {
        label: "Playing, Exploring, and Discovering with Chores at Home",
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
    <PreschoolPage
      title="Family Resources"
      eyebrow={preschool.shortName}
      intro="Helpful links for parents, curated by Victory Preschool."
    >
      <PreschoolSection
        id="preschool-resources-groups"
        eyebrow="For Parents"
        title="Resources for families."
      >
        <PreschoolGrid columns={2}>
          {resourceGroups.map((group) => (
            <PreschoolCard key={group.title} title={group.title}>
              <ul className="preschool-link-list">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <SiteLink
                      href={link.href}
                      target={
                        link.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        link.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                    >
                      {link.label}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </PreschoolCard>
          ))}
        </PreschoolGrid>
      </PreschoolSection>
    </PreschoolPage>
  );
}
