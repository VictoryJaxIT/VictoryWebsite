/**
 * @edit-guide
 * Shared hero wrapper. Edit structural behavior here and base presentation in Hero.css; individual banner content comes from the owning feature.
 */
import type { ReactNode } from "react";
export function Hero({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`hero content-section boxed ${className}`}>
      <div className="section-inner">{children}</div>
    </section>
  );
}
