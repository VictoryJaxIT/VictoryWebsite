/** @edit-guide Shared preschool contact block: address, phone, email and tour action. Contact details live in features/preschool/config/program.ts. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionGroup } from "@/components/content/ActionGroup";
import { SiteLink } from "@/components/navigation/SiteLink";
import { preschool } from "../../config/program";

export function PreschoolContact({ tone = "mist" }: { tone?: "white" | "mist" }) {
  return (
    <SectionFrame id="preschool-contact" tone={tone}>
      <div className="tw:grid tw:gap-8 tw:md:grid-cols-2 tw:md:gap-12">
        <SectionHeading
          id="preschool-contact"
          eyebrow="Visit or Ask a Question"
          title="Come see our classrooms."
        >
          The best way to get to know Victory Preschool is to visit. Request a
          tour, call the director, or send an email — we would love to meet your
          family.
        </SectionHeading>
        <div className="tw:rounded-[28px] tw:bg-white tw:p-6 tw:md:p-8">
          <p className="tw:mb-1 tw:font-label tw:text-xs tw:font-semibold tw:tracking-[0.16em] tw:text-victory-blue tw:uppercase">
            Victory Lutheran Preschool
          </p>
          <address className="tw:mb-4 tw:not-italic tw:leading-relaxed">
            <SiteLink href={preschool.mapUrl} className="tw:underline">
              {preschool.address.line1}
              <br />
              {preschool.address.line2}
            </SiteLink>
          </address>
          <p className="tw:mb-1">
            <span className="tw:font-medium tw:text-victory-ink">Phone:</span>{" "}
            <SiteLink href={preschool.phoneHref} className="tw:underline">
              {preschool.phone}
            </SiteLink>
          </p>
          <p className="tw:mb-5">
            <span className="tw:font-medium tw:text-victory-ink">Email:</span>{" "}
            <SiteLink href={preschool.emailHref} className="tw:underline">
              {preschool.email}
            </SiteLink>
          </p>
          <ActionGroup
            primary={{ href: "/preschool/tour/", label: "Request a Tour" }}
            supporting={[
              { href: preschool.facebook, label: "Facebook" },
              { href: preschool.instagram, label: "Instagram" },
            ]}
          />
        </div>
      </div>
    </SectionFrame>
  );
}
