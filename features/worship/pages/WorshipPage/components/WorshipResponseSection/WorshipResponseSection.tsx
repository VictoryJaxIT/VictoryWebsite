/** @edit-guide Worship page WorshipResponseSection. Edit copy and original provider links here; shared styling lives in components/content. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionGroup } from "@/components/content/ActionGroup";
import { ActionLink } from "@/components/content/ActionLink";
import { siteLinks } from "@/lib/content/site";
export function WorshipResponseSection() {
  return (
    <SectionFrame id="connectionCard">
      <SectionHeading
        id="connectionCard"
        eyebrow="Stay connected"
        title="Thank you for worshiping with us."
      />
      <div className="tw:grid tw:gap-8 tw:md:grid-cols-2 tw:md:gap-14">
        <article>
          <h3 className="tw:mb-3 tw:text-3xl tw:leading-tight">
            Connection Card
          </h3>
          <p className="tw:mb-4 tw:text-base tw:leading-relaxed">
            Let us know you joined us, and request more information about our
            church, teachings, or ministry.
          </p>
          <ActionGroup
            primary={{
              href: "https://docs.google.com/forms/d/e/1FAIpQLSf5QySbiEheJPbYRZdZW3lIYW-LcXbm8jkPdhrgIRxqu1ljdg/viewform",
              label: "Fill Out a Connection Card",
            }}
          />
        </article>
        <article>
          <h3 className="tw:mb-3 tw:text-3xl tw:leading-tight">
            Your support is a blessing.
          </h3>
          <p className="tw:mb-4 tw:text-base tw:leading-relaxed">
            If you are moved to give out of thanks for what Jesus has done for
            you, your support helps us win souls for Christ and coach Christians
            for life.
          </p>
          <ActionGroup
            primary={{ href: siteLinks.giving, label: "Give Today" }}
          />
        </article>
      </div>
      <div className="tw:mt-8 tw:flex tw:flex-wrap tw:items-center tw:gap-x-3 tw:text-base">
        <span>Have a question?</span>
        <ActionLink href="/contact/" secondary compact>
          Contact Us
        </ActionLink>
      </div>
    </SectionFrame>
  );
}
