/** @edit-guide Mornings with Mommy section. Edit layout here and program details in ../../config/program.ts. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { questions } from "../../config/program";
export function ProgramQuestions() {
  return (
    <SectionFrame id="mwm-faq">
      <div className="tw:grid tw:gap-7 tw:md:grid-cols-2 tw:md:gap-12">
        <SectionHeading
          id="mwm-faq"
          eyebrow="Before You Visit"
          title="Here's what to know."
        />
        <div className="tw:space-y-3">
          {questions.map((item) => (
            <details
              key={item.question}
              className="tw:rounded-2xl tw:bg-victory-mist tw:px-5 tw:py-4"
            >
              <summary className="tw:cursor-pointer tw:font-semibold tw:text-victory-ink">
                {item.question}
              </summary>
              <p className="tw:mt-4 tw:mb-0 tw:leading-relaxed">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
