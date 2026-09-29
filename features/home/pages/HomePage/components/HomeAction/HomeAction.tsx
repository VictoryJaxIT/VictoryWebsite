/** @edit-guide Shared gold primary and blue secondary homepage links. External services remain ordinary external links. */
import Link from "next/link";
import type { ReactNode } from "react";
export function HomeAction({
  href,
  secondary = false,
  children,
}: {
  href: string;
  secondary?: boolean;
  children: ReactNode;
}) {
  const className =
    "tw:inline-flex tw:min-h-12 tw:items-center tw:justify-center tw:gap-3 tw:rounded-full tw:px-6 tw:py-3 tw:text-base tw:font-semibold tw:no-underline " +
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
