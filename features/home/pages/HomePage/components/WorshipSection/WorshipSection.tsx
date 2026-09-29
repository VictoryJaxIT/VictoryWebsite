/** @edit-guide Homepage worship introduction and captured series. Update series title, artwork and destination together when a new series is selected. */
import { HomeSection } from "../HomeSection";
import { HomeSectionHeading } from "../HomeSectionHeading";
import { HomePhoto } from "../HomePhoto";
import { HomeAction } from "../HomeAction";
export function WorshipSection() {
  return (
    <HomeSection id="home-worship" tone="mist">
      <div className="tw:grid tw:items-center tw:gap-10 tw:md:grid-cols-2 tw:md:gap-16">
        <div>
          <HomePhoto
            src="/assets/victory/24b3d015d869-YrA-SAP3-UnexpectedTruths-English-TitleSlide-16x9-1-1024x576.avif"
            alt="Unexpected Truths worship series"
            contain
          />
          <HomeAction href="/unexpected-truths-worship-series/" secondary>
            Explore the Series
          </HomeAction>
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
          <p className="tw:mb-7 tw:text-base tw:leading-relaxed">
            How are Christians different? Discover the attitudes and
            perspectives that come from the Holy Spirit through Word and
            sacrament.
          </p>
          <div className="tw:flex tw:flex-wrap tw:gap-2">
            <HomeAction href="/worship/">Worship Online</HomeAction>
            <HomeAction href="/sermons/" secondary>
              Explore Sermons
            </HomeAction>
          </div>
          <a
            className="tw:mt-5 tw:inline-block tw:text-sm tw:text-victory-blue tw:underline-offset-4"
            href="https://docs.google.com/forms/d/e/1FAIpQLSf5QySbiEheJPbYRZdZW3lIYW-LcXbm8jkPdhrgIRxqu1ljdg/viewform"
          >
            Fill out a Connection Card
          </a>
        </div>
      </div>
    </HomeSection>
  );
}
