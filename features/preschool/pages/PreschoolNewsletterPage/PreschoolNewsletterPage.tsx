/** @edit-guide /preschool/newsletter/ - two sample newsletter pages in a responsive grid with contact note. */
import { SiteLink } from "@/components/navigation/SiteLink";
import { PreschoolPage } from "../../components/PreschoolPage";
import { PreschoolSection } from "../../components/PreschoolSection";
import { PreschoolGrid } from "../../components/PreschoolGrid";
import { images, preschool } from "../../config/program";

const samplePages = [
  { src: images.newsletter1, alt: "Sample preschool newsletter, page 1" },
  { src: images.newsletter2, alt: "Sample preschool newsletter, page 2" },
];

export function PreschoolNewsletterPage() {
  return (
    <PreschoolPage
      title="Newsletter"
      eyebrow={preschool.shortName}
      image={images.hero}
    >
      <PreschoolSection
        id="preschool-newsletter-pages"
        tone="gray"
        eyebrow="Monthly Newsletter"
        title="Stay in the loop."
        intro="A sample of our monthly preschool newsletter. Families receive the current edition by email each month."
      >
        <PreschoolGrid columns={2}>
          {samplePages.map((page) => (
            <SiteLink
              key={page.src}
              href={page.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${page.alt} - open full size`}
              className="preschool-figure"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={page.src} alt={page.alt} loading="lazy" />
            </SiteLink>
          ))}
        </PreschoolGrid>
      </PreschoolSection>

      <PreschoolSection
        id="preschool-newsletter-contact"
        eyebrow="Get the Current Issue"
        title="Want the latest newsletter?"
        intro="Families enrolled at Victory Preschool receive the current newsletter by email each month. Want to be added to the list?"
      >
        <p>
          Contact the director at{" "}
          <SiteLink href={preschool.emailHref}>{preschool.email}</SiteLink>.
        </p>
      </PreschoolSection>
    </PreschoolPage>
  );
}
