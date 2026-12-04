/**
 * @edit-guide
 * Two-column photo and copy block. Set `reverse` to place the photo on the right; stacks on phones.
 */
import type { ReactNode } from "react";

export function PreschoolSplit({
  image,
  alt,
  reverse = false,
  children,
}: {
  image: string;
  alt: string;
  reverse?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={`preschool-split ${reverse ? "preschool-split--reverse" : ""}`.trim()}
    >
      <div className="preschool-split-media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt={alt} loading="lazy" />
      </div>
      <div>{children}</div>
    </div>
  );
}
