/**
 * @edit-guide
 * Shared section/container primitive. Edit boxed layout behavior here and spacing defaults in ContentSection.css.
 */
import type { ReactNode } from "react";
export function ContentSection({
  children,
  boxed = false,
  className = "",
  id,
}: {
  children: ReactNode;
  boxed?: boolean;
  className?: string;
  id?: string;
}) {
  return (
    <div
      id={id}
      className={`content-section ${boxed ? "boxed" : ""} ${className}`}
    >
      {boxed ? <div className="section-inner">{children}</div> : children}
    </div>
  );
}
