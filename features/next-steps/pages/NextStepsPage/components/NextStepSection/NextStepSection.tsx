/** @edit-guide Next Steps NextStepSection: visitor copy, actions and Tailwind layout. Preserve the original NS* anchors and external quiz destination. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { SectionPhoto } from "@/components/content/SectionPhoto";
import { ActionGroup } from "@/components/content/ActionGroup";
import type { ReactNode } from "react";
type Action = { href: string; label: string };
export function NextStepSection({
  id,
  eyebrow,
  title,
  image,
  alt,
  children,
  primary,
  secondary = [],
  tone = "white",
  reverse = false,
}: {
  id: string;
  eyebrow: string;
  title: string;
  image: string;
  alt: string;
  children: ReactNode;
  primary: Action;
  secondary?: Action[];
  tone?: "white" | "mist";
  reverse?: boolean;
}) {
  return (
    <SectionFrame id={id} tone={tone}>
      <div className="tw:grid tw:items-center tw:gap-7 tw:md:grid-cols-2 tw:md:gap-14">
        <div className={reverse ? "tw:md:order-2" : ""}>
          <SectionHeading id={id} eyebrow={eyebrow} title={title} />
          <div className="tw:text-base tw:leading-relaxed tw:[&_p]:mb-4">
            {children}
          </div>
          <ActionGroup primary={primary} secondary={secondary} />
        </div>
        <div className={reverse ? "tw:md:order-1" : ""}>
          <SectionPhoto src={image} alt={alt} />
        </div>
      </div>
    </SectionFrame>
  );
}
