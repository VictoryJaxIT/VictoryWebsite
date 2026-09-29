/** @edit-guide Homepage worship introduction and captured series. Update series title, artwork and destination together when a new series is selected. */
import { HomeSection } from "../HomeSection";
import { HomeSectionHeading } from "../HomeSectionHeading";
import { HomePhoto } from "../HomePhoto";
import { HomeActionGroup } from "../HomeActionGroup";
export function WorshipSection() {
  return (
    <HomeSection id="home-worship" tone="mist">
      <div className="tw:grid tw:items-center tw:gap-7 tw:md:grid-cols-2 tw:md:gap-16">
        <div>
          <HomePhoto
            src="/assets/victory/24b3d015d869-YrA-SAP3-UnexpectedTruths-English-TitleSlide-16x9-1-1024x576.avif"
            alt="Unexpected Truths worship series"
            contain
          />
        </div>
        <div>
          <HomeSectionHeading
            id="home-worship"
            eyebrow="Worship at Victory"
            title="Grow in faith. Worship together."
          >
            Join us in person or online for a warm welcome and a comforting,
            biblical message of the victory that is ours through Jesus.
          </HomeSectionHeading>
          <h3 className="tw:mb-3 tw:text-2xl tw:leading-tight">
            Current series: Unexpected Truths
          </h3>
          <p className="tw:mb-4 tw:text-base tw:leading-relaxed">
            How are Christians different? Discover the attitudes and
            perspectives that come from the Holy Spirit through Word and
            sacrament.
          </p>
          <HomeActionGroup
            primary={{ href: "/worship/", label: "Worship Online" }}
            secondary={[{ href: "/sermons/", label: "Explore Sermons" }]}
            supporting={[
              {
                href: "/unexpected-truths-worship-series/",
                label: "Explore the Series",
              },
              {
                href: "https://docs.google.com/forms/d/e/1FAIpQLSf5QySbiEheJPbYRZdZW3lIYW-LcXbm8jkPdhrgIRxqu1ljdg/viewform",
                label: "Connection Card",
              },
            ]}
          />
        </div>
      </div>
    </HomeSection>
  );
}
