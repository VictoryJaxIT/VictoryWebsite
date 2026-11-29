/**
 * @edit-guide
 * Shared section/container primitive. Edit boxed layout behavior here and Tailwind spacing defaults here.
 */
import type { ReactNode } from "react";
export function ContentSection({
  children,
  boxed = false,
  className = "",
  id,
}: {
  children: ReactNode;
  boxed?: boolean;
  className?: string;
  id?: string;
}) {
  return (
    <div
      id={id}
      className={`content-section tw:relative tw:flex tw:flex-col tw:gap-5 tw:min-w-0 tw:flex-1 tw:max-md:max-w-full tw:max-md:w-full tw:max-md:basis-auto tw:max-md:grow-0 ${boxed ? "boxed tw:[&.boxed]:w-full tw:[&.boxed]:flex-none" : ""} ${className}`}
    >
      {boxed ? (
        <div className="section-inner tw:w-[min(100%,var(--page-width))] tw:m-auto tw:flex tw:flex-col tw:gap-5 tw:min-w-0 tw:max-[1201px]:max-w-[calc(100%-40px)] tw:max-md:max-w-full tw:max-md:w-full">
          {children}
        </div>
      ) : (
        children
      )}
    </div>
  );
}
