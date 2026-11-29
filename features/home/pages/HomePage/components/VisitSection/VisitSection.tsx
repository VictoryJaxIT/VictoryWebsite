/** @edit-guide Contact details, directions and resources. Shared provider destinations live in lib/content/site. */
import { HomeSection } from "../HomeSection";
import { HomeSectionHeading } from "../HomeSectionHeading";
import { HomePhoto } from "../HomePhoto";
import { HomeActionGroup } from "../HomeActionGroup";
import { siteLinks } from "@/lib/content/site";
export function VisitSection() {
  return (
    <HomeSection id="home-visit" tone="mist">
      <div className="tw:grid tw:items-center tw:gap-7 tw:md:grid-cols-2 tw:md:gap-16">
        <HomePhoto
          src="/assets/victory/276c2bf14c14-victory-sign-outside-day-1024x576.jpeg"
          alt="Victory Lutheran Church entrance sign"
        />
        <div>
          <HomeSectionHeading
            id="home-visit"
            eyebrow="Contact & Visit"
            title="We'd love to hear from you."
          >
            Have a question, a prayer request, or want to learn more about
            Victory? Get in touch.
          </HomeSectionHeading>
          <address className="tw:mb-4 tw:grid tw:gap-3 tw:text-base tw:not-italic">
            <span>
              4651 Kernan Blvd S<br />
              Jacksonville, FL 32224
            </span>
            <a href="tel:9046428900">(904) 642-8900</a>
            <a href="mailto:office@victorylutheran.org">
              office@victorylutheran.org
            </a>
            <span>Office hours: Monday&ndash;Friday, 9am&ndash;3pm</span>
          </address>
          <HomeActionGroup
            primary={{ href: "/contact/", label: "Contact Us" }}
            secondary={[{ href: siteLinks.map, label: "Get Directions" }]}
            supporting={[
              { href: "/resources/", label: "Explore Church Resources" },
            ]}
          />
        </div>
      </div>
    </HomeSection>
  );
}
