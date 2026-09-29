/** @edit-guide Start Here VisitDetails layout and actions. Original copy is in features/new-here/config/startHere.ts; shared presentation in components/content. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionGroup } from "@/components/content/ActionGroup";
import { SectionPhoto } from "@/components/content/SectionPhoto";
export function VisitDetails() {
  return (
    <SectionFrame id="planYourVisit" tone="mist">
      <SectionHeading
        id="planYourVisit"
        eyebrow="Plan your visit"
        title="Join us this Sunday."
      />
      <div className="tw:grid tw:items-center tw:gap-8 tw:md:grid-cols-2 tw:md:gap-14">
        <div>
          <h3 className="tw:text-3xl tw:leading-tight">Service Times</h3>
          <dl className="tw:my-6 tw:grid tw:grid-cols-[auto_1fr] tw:gap-x-5 tw:gap-y-3 tw:text-lg">
            <dt className="tw:font-semibold tw:text-victory-blue">8:00am</dt>
            <dd className="tw:m-0">Worship</dd>
            <dt className="tw:font-semibold tw:text-victory-blue">9:15am</dt>
            <dd className="tw:m-0">Bible Class and Sunday School</dd>
            <dt className="tw:font-semibold tw:text-victory-blue">10:30am</dt>
            <dd className="tw:m-0">Worship with Livestream</dd>
          </dl>
          <p className="tw:text-base tw:leading-relaxed">
            Join us for fellowship before and after the 10:30am service!
          </p>
          <h3 className="tw:mt-6 tw:text-2xl tw:leading-tight">
            Location &amp; Contact
          </h3>
          <address className="tw:mb-5 tw:text-base tw:not-italic tw:leading-relaxed">
            <a
              className="tw:block tw:py-2"
              href="https://maps.app.goo.gl/CQR6HS353nrdkjVc6"
            >
              4651 Kernan Blvd S, Jacksonville, FL 32224
            </a>
            <a className="tw:block tw:py-2" href="tel:9046428900">
              (904) 642-8900
            </a>
            <a
              className="tw:block tw:break-words tw:py-2"
              href="mailto:office@victorylutheran.org"
            >
              office@victorylutheran.org
            </a>
          </address>
          <ActionGroup
            primary={{
              href: "https://maps.app.goo.gl/CQR6HS353nrdkjVc6",
              label: "Get Directions",
            }}
            secondary={[
              { href: "/worship/", label: "Worship Online" },
              { href: "/contact/", label: "Contact Us" },
            ]}
          />
        </div>
        <SectionPhoto
          src="/assets/victory/8f5f17b1a4e0-victory-front-outside-day-1024x576.jpeg"
          alt="Victory Lutheran Church exterior"
        />
      </div>
    </SectionFrame>
  );
}
