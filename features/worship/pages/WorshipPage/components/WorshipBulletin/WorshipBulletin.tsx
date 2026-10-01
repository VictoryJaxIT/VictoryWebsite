/** @edit-guide Worship page WorshipBulletin. Edit copy and original provider links here; shared styling lives in components/content. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionLink } from "@/components/content/ActionLink";
const bulletin = "/assets/victory/727f4604c1eb-260927p18.pdf";
export function WorshipBulletin() {
  return (
    <SectionFrame id="worshipFolder" tone="mist">
      <div className="tw:max-w-4xl">
        <SectionHeading
          id="worshipFolder"
          eyebrow="Follow along"
          title="Worship Folder"
        >
          Read the worship bulletin alongside the service.
        </SectionHeading>
        <ActionLink href={bulletin}>Open Worship Bulletin</ActionLink>
        <details className="tw:mt-4">
          <summary className="tw:inline-flex tw:min-h-11 tw:items-center tw:gap-2 tw:text-base tw:font-semibold tw:text-victory-blue">
            Preview the bulletin on this page <span aria-hidden="true">+</span>
          </summary>
          <div id="worshipFolderCode" className="tw:mt-3">
            <iframe
              src={bulletin}
              title="Worship bulletin preview"
              loading="lazy"
              className="tw:block tw:h-[500px] tw:w-full tw:rounded-2xl tw:bg-white tw:md:h-[650px]"
            />
            <p className="tw:mt-3 tw:text-sm">
              If the preview is unavailable, use the bulletin link above.
            </p>
          </div>
        </details>
      </div>
    </SectionFrame>
  );
}
