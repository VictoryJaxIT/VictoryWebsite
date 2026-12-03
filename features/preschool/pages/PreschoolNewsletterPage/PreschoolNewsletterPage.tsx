/** @edit-guide /preschool/newsletter/ — two sample newsletter pages in a responsive grid with contact note. */
import { PageHero } from "@/components/content/PageHero";
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { SiteLink } from "@/components/navigation/SiteLink";
import { pageHeroes } from "@/config/pageHeroes";
import { PreschoolSubnav } from "../../components/PreschoolSubnav";
import { PreschoolContact } from "../../components/PreschoolContact";
import { images, preschool } from "../../config/program";

const samplePages = [
  { src: images.newsletter1, alt: "Sample preschool newsletter, page 1" },
  { src: images.newsletter2, alt: "Sample preschool newsletter, page 2" },
];

export function PreschoolNewsletterPage() {
  return (
    <main id="content">
      <PageHero
        title="Newsletter"
        image={pageHeroes["/preschool/newsletter/"].image}
      />
      <PreschoolSubnav />

      <SectionFrame id="preschool-newsletter-intro">
        <SectionHeading
          id="preschool-newsletter-intro"
          eyebrow="Monthly Newsletter"
          title="Stay in the loop."
        >
          A sample of our monthly preschool newsletter. Families receive the
          current edition by email each month.
        </SectionHeading>
      </SectionFrame>

      <SectionFrame id="preschool-newsletter-pages" tone="mist">
        <div className="tw:grid tw:gap-6 tw:md:grid-cols-2 tw:md:gap-8">
          {samplePages.map((page) => (
            <a
              key={page.src}
              href={page.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${page.alt} — open full size`}
              className="tw:block tw:overflow-hidden tw:rounded-[28px] tw:border tw:border-[#dbe6f5] tw:bg-white tw:shadow-sm tw:transition tw:hover:shadow-md"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={page.src}
                alt={page.alt}
                className="tw:w-full tw:object-contain"
                loading="lazy"
              />
            </a>
          ))}
        </div>
      </SectionFrame>

      <SectionFrame id="preschool-newsletter-contact">
        <SectionHeading
          id="preschool-newsletter-contact"
          eyebrow="Get the Current Issue"
          title="Want the latest newsletter?"
        >
          Families enrolled at Victory Preschool receive the current newsletter
          by email each month. Want to be added to the list?
        </SectionHeading>
        <p className="tw:text-lg tw:leading-relaxed tw:text-victory-text">
          Contact the director at{" "}
          <SiteLink
            href={preschool.emailHref}
            className="tw:font-medium tw:text-victory-blue tw:underline tw:underline-offset-4"
          >
            {preschool.email}
          </SiteLink>
          .
        </p>
      </SectionFrame>

      <PreschoolContact tone="mist" />
    </main>
  );
}
