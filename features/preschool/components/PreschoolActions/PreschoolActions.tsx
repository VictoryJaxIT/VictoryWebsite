/** @edit-guide Button row for one or more CallToAction links inside a preschool section. */
import type { ReactNode } from "react";

export function PreschoolActions({ children }: { children: ReactNode }) {
  return <div className="preschool-actions">{children}</div>;
}
