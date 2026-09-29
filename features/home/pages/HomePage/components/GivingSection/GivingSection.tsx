/** @edit-guide Closing giving invitation. Preserve the original external giving provider. */
import { HomeSection } from "../HomeSection";
import { HomeSectionHeading } from "../HomeSectionHeading";
import { HomeAction } from "../HomeAction";
import { siteLinks } from "@/lib/content/site";
export function GivingSection() {
  return (
    <HomeSection id="home-giving">
      <div className="tw:flex tw:flex-col tw:items-start tw:justify-between tw:gap-6 tw:md:flex-row tw:md:items-center">
        <HomeSectionHeading
          id="home-giving"
          eyebrow="Give"
          title="Your support is a blessing."
        >
          Your gifts, given in thanks for what Jesus has done, support our
          ministry as we win souls for Christ and coach Christians for life.
        </HomeSectionHeading>
        <div className="tw:shrink-0">
          <HomeAction href={siteLinks.giving}>Give Today</HomeAction>
        </div>
      </div>
    </HomeSection>
  );
}
