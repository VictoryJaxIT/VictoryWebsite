/**
 * @edit-guide
 * Shared call-to-action link primitive. Edit button markup here and Tailwind presentation here; destinations belong to callers.
 */
import type { ReactNode } from "react";
import { SiteLink } from "@/components/navigation/SiteLink";
export function CallToAction({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <SiteLink
      href={href}
      className="button tw:inline-flex tw:items-center tw:justify-center tw:bg-victory-blue tw:text-white tw:border-2 tw:border-solid tw:border-[#98b9f2] tw:rounded-[30px] tw:px-5 tw:py-3 tw:font-label tw:text-[12px] tw:min-[1025px]:text-[16px] tw:leading-[1.1] tw:font-medium tw:uppercase tw:text-center tw:no-underline tw:transition-[color,background] tw:duration-150 tw:hover:bg-white tw:hover:text-victory-blue"
    >
      {children}
    </SiteLink>
  );
}
