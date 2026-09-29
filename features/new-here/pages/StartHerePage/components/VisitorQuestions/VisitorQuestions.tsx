/** @edit-guide Start Here VisitorQuestions layout and actions. Original copy is in features/new-here/config/startHere.ts; shared presentation in components/content. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionLink } from "@/components/content/ActionLink";
import { startHereContent as copy } from "@/features/new-here/config/startHere";
export function VisitorQuestions() {
  return (
    <SectionFrame id="questions">
      <SectionHeading
        id="questions"
        eyebrow="Have more questions?"
        title="We have answers."
      >
        {copy.questionsIntro[0]}
      </SectionHeading>
      <div className="tw:max-w-4xl">
        {copy.questions.map((q) => (
          <details
            key={q.title}
            className="tw:group tw:border-0 tw:border-b tw:border-solid tw:border-[#d9e3ef] tw:py-2"
          >
            <summary className="tw:flex tw:min-h-14 tw:list-none tw:items-center tw:justify-between tw:gap-4 tw:py-3 tw:text-lg tw:font-semibold tw:text-victory-ink tw:[&::-webkit-details-marker]:hidden">
              {q.title}
              <span
                aria-hidden="true"
                className="tw:text-2xl tw:font-normal tw:text-victory-blue tw:group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <div className="tw:pb-4 tw:text-base tw:leading-relaxed">
              {q.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {q.links.map((l) => (
                <ActionLink key={l.href} href={l.href} secondary compact>
                  {l.label}
                </ActionLink>
              ))}
            </div>
          </details>
        ))}
      </div>
      <div className="tw:mt-5 tw:flex tw:flex-wrap tw:items-center tw:gap-x-3 tw:text-base">
        <span>Still have questions?</span>
        <ActionLink href="/contact/" secondary compact>
          Contact Us
        </ActionLink>
      </div>
    </SectionFrame>
  );
}
