/** @edit-guide Contact page ContactOverview. Keep styling in TSX/Tailwind and staff details in config/contacts.ts. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionGroup } from "@/components/content/ActionGroup";
import { siteLinks } from "@/lib/content/site";
export function ContactOverview() {
  return (
    <SectionFrame id="contact-information">
      <div className="tw:grid tw:items-center tw:gap-7 tw:md:grid-cols-2 tw:md:gap-12">
        <div>
          <SectionHeading
            id="contact-information"
            eyebrow="Hey There!"
            title="We'd love to hear from you!"
          >
            We&apos;re so glad you&apos;re interested in connecting with our
            church! If you have any questions, comments or prayer requests,
            we&apos;d love to hear from you.
          </SectionHeading>
          <address className="tw:mb-5 tw:space-y-2 tw:not-italic">
            <a href="tel:9046428900" className="tw:block tw:text-victory-blue">
              (904) 642-8900
            </a>
            <a
              href="mailto:office@victorylutheran.org"
              className="tw:block tw:text-victory-blue tw:break-words"
            >
              office@victorylutheran.org
            </a>
            <p className="tw:mb-0">
              4651 Kernan Blvd S<br />
              Jacksonville, FL 32224
            </p>
          </address>
          <ActionGroup
            primary={{
              href: "mailto:office@victorylutheran.org",
              label: "Email Us",
            }}
            secondary={[
              {
                href: "https://maps.app.goo.gl/hbyLUdaFESXHYNri8",
                label: "Google Maps",
              },
            ]}
            supporting={[
              {
                href: "https://maps.apple/p/~ioTQcabGPqhBP",
                label: "Apple Maps",
              },
            ]}
          />
          <p className="tw:mt-5 tw:mb-2 tw:text-base">
            Connect with us on social media for the latest news and events.
          </p>
          <div className="tw:flex tw:flex-wrap tw:gap-x-5">
            {siteLinks.social.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="tw:inline-flex tw:min-h-11 tw:items-center tw:text-base tw:text-victory-blue tw:underline tw:underline-offset-4"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
        <iframe
          src={siteLinks.mapEmbed}
          title="Find Victory Lutheran Church"
          loading="lazy"
          className="tw:h-[350px] tw:w-full tw:rounded-[28px] tw:md:h-[450px]"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    </SectionFrame>
  );
}
