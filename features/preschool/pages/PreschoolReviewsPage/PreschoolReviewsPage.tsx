/** @edit-guide /preschool/reviews/ composition. Review widget URL and contact facts live in ../../config/program.ts. Reviews are third-party content owned by the preschool's review provider. */
import { CallToAction } from "@/components/content/CallToAction";
import { SiteLink } from "@/components/navigation/SiteLink";
import { PreschoolPage } from "../../components/PreschoolPage";
import { PreschoolSection } from "../../components/PreschoolSection";
import { PreschoolGrid } from "../../components/PreschoolGrid";
import { PreschoolCard } from "../../components/PreschoolCard";
import { PreschoolActions } from "../../components/PreschoolActions";
import { images, preschool } from "../../config/program";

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
    <PreschoolPage
      title="Parent Reviews"
      eyebrow={preschool.shortName}
      image={images.sign}
    >
      <PreschoolSection
        id="preschool-reviews-intro"
        tone="gray"
        eyebrow="Parent Reviews"
        title="What families say about Victory."
        intro="Victory Preschool families share their experiences through Google and Yelp reviews. The full, live review list is shown below. It also includes reviews for Victory Lutheran Church, because both share one review page."
      >
        <iframe
          src={preschool.reviewsEmbedUrl}
          title="Victory Lutheran Church and Preschool reviews"
          loading="lazy"
          className="preschool-embed"
        />
        <p>
          Reviews are collected and displayed by{" "}
          <SiteLink
            href={preschool.reviewsSiteUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            victorypreschoolreviews.com
          </SiteLink>
          . If the review list does not load,{" "}
          <SiteLink
            href={preschool.reviewsSiteUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            open it in a new tab
          </SiteLink>
          .
        </p>
      </PreschoolSection>

      <PreschoolSection
        id="preschool-reviews-recent"
        eyebrow="Recent Reviews"
        title="A few words from current families."
      >
        <PreschoolGrid columns={3}>
          {recentReviews.map((review) => (
            <PreschoolCard key={review.author} title={review.author}>
              <blockquote>“{review.quote}”</blockquote>
              <p>{review.date}</p>
            </PreschoolCard>
          ))}
        </PreschoolGrid>
        <PreschoolActions>
          <CallToAction href="/preschool/tour/">Request a Tour</CallToAction>
          <CallToAction href={preschool.facebook}>Facebook</CallToAction>
          <CallToAction href="/preschool/contact/">Contact</CallToAction>
        </PreschoolActions>
      </PreschoolSection>
    </PreschoolPage>
  );
}
