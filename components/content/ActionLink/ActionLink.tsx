/** @edit-guide Shared gold primary and blue secondary public-page links. External services remain ordinary external links. */
import Link from "next/link";
import type { ReactNode } from "react";
export function ActionLink({
  href,
  secondary = false,
  compact = false,
  children,
}: {
  href: string;
  secondary?: boolean;
  compact?: boolean;
  children: ReactNode;
}) {
  const className =
    "tw:inline-flex tw:items-center tw:justify-center tw:gap-3 tw:rounded-full tw:text-base tw:font-semibold tw:no-underline " +
    (compact
      ? "tw:min-h-11 tw:px-0 tw:py-2 "
      : "tw:min-h-12 tw:px-6 tw:py-3 ") +
    (secondary
      ? "tw:text-victory-blue tw:underline-offset-4 tw:hover:underline"
      : "tw:bg-victory-gold tw:text-victory-ink tw:hover:bg-[#ffd181] tw:hover:text-victory-ink");
  const label = (
    <>
      {children}
      <span aria-hidden="true">&rarr;</span>
    </>
  );
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {label}
    </Link>
  ) : (
    <a href={href} className={className}>
      {label}
    </a>
  );
}
