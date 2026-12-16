/** @edit-guide /preschool/family-resources/ — kindergarten guides and parenting links. */
import { SiteLink } from "@/components/navigation/SiteLink";
import { PreschoolPage } from "../../components/PreschoolPage";
import { PreschoolSection } from "../../components/PreschoolSection";
import styles from "./resources.module.css";
import { images, preschool } from "../../config/program";

const guides = [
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
];
const resourceGroups = [
  {
    title: "Faith at home",
    icon: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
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
        href: "https://rhodawolle.com/podcast",
      },
    ],
  },
  {
    title: "Florida early learning",
    icon: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z",
    links: [
      {
        label: "Parent Pages (Florida Division of Early Learning)",
        href: "https://www.fldoe.org/schools/early-learning/parents/parent-pages.stml",
      },
      {
        label: "Florida Division of Early Learning: Resources for Parents",
        href: "https://www.fldoe.org/schools/early-learning/parents/",
      },
    ],
  },
  {
    title: "Articles from NAEYC",
    icon: "M5 3h14v18H5ZM9 8h6M9 12h6M9 16h4",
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
      image={images.programVpk}
      title="Family Resources"
      eyebrow={preschool.shortName}
      intro="Helpful links for parents, curated by Victory Preschool."
    >
      <PreschoolSection
        id="preschool-resources-groups"
        tone="gray"
        eyebrow="Family guides"
        title="Getting ready for kindergarten"
      >
        <ul className={styles.guides}>
          {guides.map(({ label, href }) => (
            <li key={href}>
              <SiteLink href={href}>
                <span className={styles.pdf}>PDF</span>
                <span>{label}</span>
                <span className={styles.open}>
                  Open guide <span aria-hidden="true">&rarr;</span>
                </span>
              </SiteLink>
            </li>
          ))}
        </ul>
      </PreschoolSection>
      <PreschoolSection eyebrow="For parents" title="Explore by topic">
        <div className={styles.topics}>
          {resourceGroups.map(({ title, icon, links }) => (
            <section key={title} className={styles.topic}>
              <h3>
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d={icon} />
                </svg>
                {title}
              </h3>
              <ul>
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <SiteLink
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>
                        {label}
                        <span className="tw:sr-only">
                          {" "}
                          (opens in a new tab)
                        </span>
                      </span>
                      <svg
                        aria-hidden="true"
                        width="19"
                        height="19"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5M14 3h7v7M21 3 10 14" />
                      </svg>
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </PreschoolSection>
    </PreschoolPage>
  );
}
