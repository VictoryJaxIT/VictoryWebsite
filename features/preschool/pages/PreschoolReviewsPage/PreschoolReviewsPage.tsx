/** @edit-guide /preschool/reviews/ composition. Review widget URL and contact facts live in ../../config/program.ts. Reviews are third-party content owned by the preschool's review provider. */
import { PageHero } from "@/components/content/PageHero";
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionGroup } from "@/components/content/ActionGroup";
import { SiteLink } from "@/components/navigation/SiteLink";
import { pageHeroes } from "@/config/pageHeroes";
import { PreschoolSubnav } from "../../components/PreschoolSubnav";
import { PreschoolContact } from "../../components/PreschoolContact";
import { preschool } from "../../config/program";

const recentReviews = [
  {
    quote:
      "I am so grateful to the Victory Lutheran Preschool. My daughter loves going to school, has learned so much, made new friends and has grown so much over the last year. The teachers are absolutely amazing.",
    author: "Bethany Scott",
    date: "August 2026",
  },
  {
    quote:
      "My daughter went to VPK here in 2023-24. She was truly happy here and never wanted to miss her school even for a single day. The study pattern was wonderful. All that she learned in class and chapel she still remembers.",
    author: "Rachel R.",
    date: "July 2026",
  },
  {
    quote:
      "My son attended VPK for the 2025-2026 school year. We loved the environment, the staff are so kind and warm, they put so much love into the children. He had a wonderful, fun year.",
    author: "Danielle Lagenour",
    date: "May 2026",
  },
] as const;

export function PreschoolReviewsPage() {
  return (
    <main id="content">
      <PageHero
        title={pageHeroes["/preschool/reviews/"].title}
        eyebrow={preschool.shortName}
        image={pageHeroes["/preschool/reviews/"].image}
      />
      <PreschoolSubnav />

      <SectionFrame id="preschool-reviews-intro" tone="white">
        <SectionHeading
          id="preschool-reviews-intro"
          eyebrow="Parent Reviews"
          title="What families say about Victory."
        >
          Victory Preschool families share their experiences through Google and
          Yelp reviews. The full, live review list is shown below. It also
          includes reviews for Victory Lutheran Church, because both share one
          review page.
        </SectionHeading>
        <div className="tw:overflow-hidden tw:rounded-[28px] tw:border tw:border-[#dbe6f5] tw:bg-white">
          <iframe
            src={preschool.reviewsEmbedUrl}
            title="Victory Lutheran Church and Preschool reviews"
            loading="lazy"
            className="tw:block tw:min-h-[1200px] tw:w-full tw:border-0"
          />
        </div>
        <p className="tw:mt-4 tw:mb-0 tw:text-sm tw:text-victory-text">
          Reviews are collected and displayed by{" "}
          <SiteLink
            href={preschool.reviewsSiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tw:text-victory-blue tw:underline tw:underline-offset-4"
          >
            victorypreschoolreviews.com
          </SiteLink>
          . If the review list does not load,{" "}
          <SiteLink
            href={preschool.reviewsSiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tw:text-victory-blue tw:underline tw:underline-offset-4"
          >
            open it in a new tab
          </SiteLink>
          .
        </p>
      </SectionFrame>

      <SectionFrame id="preschool-reviews-recent" tone="mist">
        <SectionHeading
          id="preschool-reviews-recent"
          eyebrow="Recent Reviews"
          title="A few words from current families."
        />
        <div className="tw:grid tw:gap-6 tw:md:grid-cols-3">
          {recentReviews.map((review) => (
            <figure
              key={review.author}
              className="tw:flex tw:h-full tw:flex-col tw:rounded-[28px] tw:bg-white tw:p-6"
            >
              <blockquote className="tw:mb-5 tw:flex-1 tw:leading-relaxed tw:text-victory-ink">
                “{review.quote}”
              </blockquote>
              <figcaption className="tw:text-sm tw:text-victory-text">
                <span className="tw:font-medium tw:text-victory-ink">
                  {review.author}
                </span>
                <br />
                {review.date}
              </figcaption>
            </figure>
          ))}
        </div>
        <ActionGroup
          primary={{ href: "/preschool/tour/", label: "Request a Tour" }}
          secondary={[
            { href: preschool.facebook, label: "Facebook" },
            { href: "/preschool/contact/", label: "Contact" },
          ]}
        />
      </SectionFrame>

      <PreschoolContact />
    </main>
  );
}
