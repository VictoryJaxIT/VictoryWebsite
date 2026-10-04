/** @edit-guide Contact page StaffContacts. Keep styling in TSX/Tailwind and staff details in config/contacts.ts. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { contacts } from "../../config/contacts";
export function StaffContacts() {
  return (
    <SectionFrame id="staff-contacts" tone="mist">
      <SectionHeading
        id="staff-contacts"
        eyebrow="Staff Contact"
        title="Connect with Our Team"
      />
      <div className="tw:grid tw:gap-6 tw:md:grid-cols-2">
        {contacts.map((person) => (
          <article
            key={person.email}
            className="tw:rounded-[28px] tw:bg-white tw:p-6 tw:md:p-8"
          >
            <p className="tw:mb-2 tw:text-sm tw:font-medium tw:text-victory-blue">
              {person.role}
            </p>
            <h3 className="tw:mb-3 tw:font-heading tw:text-3xl">
              {person.name}
            </h3>
            {person.note && (
              <p className="tw:mb-3 tw:text-base tw:leading-relaxed">
                {person.note}
              </p>
            )}
            <a
              href={"tel:" + person.tel}
              className="tw:block tw:min-h-11 tw:text-victory-blue"
            >
              {person.phone}
            </a>
            <a
              href={"mailto:" + person.email}
              className="tw:block tw:break-words tw:text-victory-blue"
            >
              {person.email}
            </a>
          </article>
        ))}
      </div>
    </SectionFrame>
  );
}
