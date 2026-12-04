/**
 * @edit-guide
 * Shared call-to-action link primitive. Edit button markup here and appearance in CallToAction.css; destinations belong to callers.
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
    <SiteLink href={href} className="button">
      {children}
    </SiteLink>
  );
}
