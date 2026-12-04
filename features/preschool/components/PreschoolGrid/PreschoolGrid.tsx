/** @edit-guide Responsive column layout for card or text blocks inside a preschool section. */
import type { ReactNode } from "react";

export function PreschoolGrid({
  columns = 2,
  children,
}: {
  columns?: 2 | 3;
  children: ReactNode;
}) {
  return (
    <div className={`preschool-grid preschool-grid--${columns}`}>
      {children}
    </div>
  );
}
