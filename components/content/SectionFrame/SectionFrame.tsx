/** @edit-guide Shared public-page width, spacing and section backgrounds. Section copy stays in each named section component. */
import type { ReactNode } from "react";
export function SectionFrame({
  id,
  tone = "white",
  children,
}: {
  id: string;
  tone?: "white" | "mist";
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={id + "-title"}
      className={
        "tw:px-5 tw:py-10 tw:md:px-6 tw:md:py-24 " +
        (tone === "mist" ? "tw:bg-victory-mist" : "tw:bg-white")
      }
    >
      <div className="tw:mx-auto tw:max-w-victory">{children}</div>
    </section>
  );
}
