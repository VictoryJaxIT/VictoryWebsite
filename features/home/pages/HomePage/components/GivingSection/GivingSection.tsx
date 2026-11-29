/** @edit-guide Closing giving invitation. Preserve the original external giving provider. */
import { HomeSection } from "../HomeSection";
import { HomeSectionHeading } from "../HomeSectionHeading";
import { HomeActionGroup } from "../HomeActionGroup";
import { siteLinks } from "@/lib/content/site";
export function GivingSection() {
  return (
    <HomeSection id="home-giving">
      <div className="tw:max-w-2xl">
        <HomeSectionHeading
          id="home-giving"
          eyebrow="Give"
          title="Your support is a blessing."
        >
          Your gifts, given in thanks for what Jesus has done, support our
          ministry as we win souls for Christ and coach Christians for life.
        </HomeSectionHeading>
        <HomeActionGroup
          primary={{ href: siteLinks.giving, label: "Give Today" }}
        />
      </div>
    </HomeSection>
  );
}
