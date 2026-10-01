/** @edit-guide Starting Point RegistrationSection content and Tailwind presentation. Use shared content primitives for consistent layout. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionGroup } from "@/components/content/ActionGroup";
export function RegistrationSection() {
  return (
    <SectionFrame id="register" tone="mist">
      <div className="tw:grid tw:items-center tw:gap-6 tw:md:grid-cols-2 tw:md:gap-12">
        <SectionHeading
          id="register"
          eyebrow="Take the Next Step"
          title="Ready to join us?"
        />
        <div>
          <p className="tw:mb-5 tw:leading-relaxed">
            Open the registration page on our current website to sign up. If you
            have questions or need help registering, please contact us.
          </p>
          <ActionGroup
            primary={{
              href: "https://victorylutheran.org/starting-point/",
              label: "Open Registration",
            }}
            secondary={[{ href: "/contact/", label: "Contact Us" }]}
          />
        </div>
      </div>
    </SectionFrame>
  );
}
