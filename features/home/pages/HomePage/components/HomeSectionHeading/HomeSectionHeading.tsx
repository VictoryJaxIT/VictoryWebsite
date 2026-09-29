/** @edit-guide Consistent section eyebrow, serif heading and introduction. Pass a matching section id for accessible labels. */
import type { ReactNode } from "react";
export function HomeSectionHeading({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="tw:mb-6 tw:max-w-2xl tw:md:mb-8">
      <p className="tw:mb-3 tw:font-label tw:text-xs tw:font-semibold tw:tracking-[0.16em] tw:uppercase tw:text-victory-blue">
        {eyebrow}
      </p>
      <h2
        id={id + "-title"}
        className="tw:mb-4 tw:md:mb-5 tw:font-heading tw:text-4xl tw:leading-tight tw:text-victory-ink tw:md:text-5xl"
      >
        {title}
      </h2>
      {children && (
        <p className="tw:mb-0 tw:text-lg tw:leading-relaxed tw:text-victory-text">
          {children}
        </p>
      )}
    </div>
  );
}
