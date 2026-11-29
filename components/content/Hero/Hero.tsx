/**
 * @edit-guide
 * Shared hero wrapper. Edit structural behavior here and Tailwind presentation here; individual banner content comes from the owning feature.
 */
import type { ReactNode } from "react";
export function Hero({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section
      id={id}
      className={`hero content-section boxed tw:relative tw:flex tw:flex-col tw:gap-5 tw:min-w-0 tw:w-full tw:flex-none tw:bg-[#526674] tw:text-white tw:min-h-[340px] tw:justify-center tw:pt-[145px] tw:[&_h1]:text-white tw:[&_h1]:text-center tw:[&_.title]:text-white tw:max-md:min-h-[370px] tw:max-md:pt-[140px] tw:max-md:px-4 tw:max-md:pb-10 tw:max-md:bg-cover tw:max-md:bg-center tw:max-md:[&_h1]:text-[48px] ${className}`}
    >
      <div className="section-inner tw:w-[min(100%,var(--page-width))] tw:m-auto tw:flex tw:flex-col tw:gap-5 tw:min-w-0 tw:max-[1201px]:max-w-[calc(100%-40px)] tw:max-md:max-w-full tw:max-md:w-full">
        {children}
      </div>
    </section>
  );
}
