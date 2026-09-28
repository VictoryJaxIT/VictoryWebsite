/**
 * @edit-guide
 * Shared internal/external link boundary. Edit routing rules here; page-specific destinations belong to their feature or navigation configuration.
 */
import Link from "next/link";
import type { ReactNode } from "react";
export function SiteLink({
  href,
  children,
  className,
  ...rest
}: {
  href: string;
  children: ReactNode;
  className?: string;
  [key: string]: unknown;
}) {
  if (
    href.startsWith("/") &&
    !href.startsWith("//") &&
    !href.startsWith("/assets/")
  )
    return (
      <Link href={href} className={className} {...rest}>
        {children}
      </Link>
    );
  return (
    <a href={href} className={className} {...rest}>
      {children}
    </a>
  );
}
