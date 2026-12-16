/** @edit-guide /preschool/reviews/ composition. Review widget URL and contact facts live in ../../config/program.ts. Reviews are third-party content owned by the preschool's review provider. */
import { CallToAction } from "@/components/content/CallToAction";
import { SiteLink } from "@/components/navigation/SiteLink";
import { PreschoolPage } from "../../components/PreschoolPage";
import { PreschoolSection } from "../../components/PreschoolSection";
import { PreschoolGrid } from "../../components/PreschoolGrid";
import styles from "./reviews.module.css";
import { images, preschool } from "../../config/program";

const featuredReviews = [
  {
    quote:
      "I am so grateful to the Victory Lutheran Preschool. My daughter Evelyn loves going to school, has learned so much, made new friends and has grown so much over the last year. The teachers are absolutely amazing. So thankful this was our first school experience and it has been so incredible.",
    author: "Bethany Scott",
    date: "August 1, 2026",
  },
  {
    quote:
      "My daughter went to VPK here in 2023-24. Time flies but feels yesterday. It is wonderful here. She was truly happy here and never wanted to miss her school even for a single day. Entire staff and the director then (Mrs. Anne) were very helpful, patient and kind. My daughter's teachers were Mrs. Heather and Ms. Kristen. The study pattern was wonderful. All that she learned in class and chapel she still remembers. The school atmosphere is great. Wish Victory Lutheran Church and Preschool all the best and hope it grows into a bigger school so that a happy generation of kids come out through it.",
    author: "Rachel Rachel",
    date: "July 25, 2026",
  },
  {
    quote:
      "My son attended VPK for the 2025-2026 school year. We loved the environment, the staff are so kind and warm, they put so much love into the children. He had a wonderful, fun year. So thankful we found Victory Lutheran!",
    author: "Danielle Lagenour",
    date: "May 23, 2026",
  },
] as const;

export function PreschoolReviewsPage() {
  return (
    <PreschoolPage
      title="Parent Reviews"
      eyebrow={preschool.shortName}
      image={images.sign}
    >
      <PreschoolSection id="preschool-reviews-recent">
        <div className={styles.heading}>
          <div>
            <p>Google review excerpts</p>
            <h2>From preschool families</h2>
          </div>
          <CallToAction href={preschool.googleReviewUrl}>
            Write a Google review
          </CallToAction>
        </div>
        <PreschoolGrid columns={3}>
          {featuredReviews.map(({ author, quote, date }) => (
            <figure className={styles.review} key={author}>
              <span aria-hidden="true">“</span>
              <blockquote>{quote}</blockquote>
              <figcaption>
                <strong>{author}</strong>
                Google review · {date}
              </figcaption>
            </figure>
          ))}
        </PreschoolGrid>
        <div className={styles.links}>
          <SiteLink href={preschool.googleListingUrl}>
            View reviews on Google Maps
          </SiteLink>
          <SiteLink href="/preschool/contact/">Contact the preschool</SiteLink>
        </div>
        <details className={styles.feed} id="preschool-reviews-intro">
          <summary>More reviews from Google and Yelp</summary>
          <p>
            Victory Preschool and Victory Lutheran Church share this listing.{" "}
            <SiteLink
              href={preschool.reviewsEmbedUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open the review feed in a new tab
            </SiteLink>
          </p>
          <iframe
            src={preschool.reviewsEmbedUrl}
            title="Victory Lutheran Church and Preschool reviews"
            loading="lazy"
          />
        </details>
      </PreschoolSection>
    </PreschoolPage>
  );
}
