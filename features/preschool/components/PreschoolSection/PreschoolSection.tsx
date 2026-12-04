/**
 * @edit-guide
 * Section wrapper inside a preschool page: optional eyebrow, heading and intro, then the page body.
 * Choose the background tone from the church palette: white, gray or blue.
 */
import type { ReactNode } from "react";

const tones = {
  white: "",
  gray: "preschool-section--gray",
  blue: "preschool-section--blue",
} as const;

export function PreschoolSection({
  id,
  eyebrow,
  title,
  intro,
  tone = "white",
  children,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  tone?: keyof typeof tones;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`preschool-section ${tones[tone]}`.trim()}>
      <div className="preschool-inner">
        {eyebrow || title || intro ? (
          <div className="preschool-heading">
            {eyebrow ? <p className="preschool-eyebrow">{eyebrow}</p> : null}
            {title ? <h2>{title}</h2> : null}
            {intro ? <p>{intro}</p> : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}
