/**
 * @edit-guide
 * Card for programs, staff or resources. Renders free-form children in the card body; pass `image`
 * for a photo or leave it off for a text-only card.
 */
import type { ReactNode } from "react";
import { SiteLink } from "@/components/navigation/SiteLink";

export function PreschoolCard({
  image,
  alt,
  badge,
  title,
  href,
  linkLabel,
  children,
}: {
  image?: string;
  alt?: string;
  badge?: string;
  title: string;
  href?: string;
  linkLabel?: string;
  children?: ReactNode;
}) {
  return (
    <article className="preschool-card">
      {badge && <span className="preschool-age">{badge}</span>}
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={image} alt={alt || ""} loading="lazy" />
      ) : null}
      <div className="preschool-card-body">
        <h3>{title}</h3>
        {children}
        {href ? (
          <SiteLink href={href} className="button">
            {linkLabel || "Learn more"}
          </SiteLink>
        ) : null}
      </div>
    </article>
  );
}
