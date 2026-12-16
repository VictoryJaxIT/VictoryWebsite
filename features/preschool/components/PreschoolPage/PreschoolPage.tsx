/**
 * @edit-guide
 * Page frame for every /preschool/ route: church-style banner, section navigation, page body and the
 * shared contact block. Copy belongs to the page component; design tokens come from styles/preschool.css.
 */
import type { ReactNode } from "react";
import { PreschoolSubnav } from "../PreschoolSubnav";
import { PreschoolContact } from "../PreschoolContact";

export function PreschoolPage({
  title,
  eyebrow,
  intro,
  image,
  heroAction,
  children,
  contact = true,
}: {
  title: string;
  eyebrow?: string;
  intro?: string;
  image?: string;
  heroAction?: ReactNode;
  children: ReactNode;
  contact?: boolean;
}) {
  return (
    <main id="content" className="reference-page preschool-page">
      <header
        className="preschool-banner"
        style={
          image
            ? {
                backgroundImage: `linear-gradient(rgba(23, 42, 56, 0.62), rgba(23, 42, 56, 0.62)), url(${image})`,
              }
            : undefined
        }
      >
        <div className="preschool-banner-inner">
          {eyebrow ? <p className="preschool-eyebrow">{eyebrow}</p> : null}
          <h1>{title}</h1>
          {intro ? <p className="preschool-intro">{intro}</p> : null}
          {heroAction}
        </div>
      </header>
      <PreschoolSubnav />
      {children}
      {contact ? <PreschoolContact /> : null}
    </main>
  );
}
