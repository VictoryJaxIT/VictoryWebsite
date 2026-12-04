/**
 * @edit-guide
 * Shared preschool contact block: address, phone, email and actions. Contact details live in
 * features/preschool/config/program.ts; appearance in styles/preschool.css.
 */
import { CallToAction } from "@/components/content/CallToAction";
import { SiteLink } from "@/components/navigation/SiteLink";
import { preschool } from "../../config/program";

export function PreschoolContact() {
  return (
    <section id="preschool-contact" className="preschool-contact">
      <div className="preschool-contact-inner">
        <div>
          <p className="preschool-eyebrow">Visit or Ask a Question</p>
          <h2>Come see our classrooms.</h2>
          <p>
            The best way to get to know Victory Preschool is to visit. Request a
            tour, call the director, or send an email — we would love to meet
            your family.
          </p>
          <div className="preschool-actions">
            <CallToAction href="/preschool/tour/">Request a Tour</CallToAction>
          </div>
        </div>
        <div className="preschool-contact-card">
          <p>
            <strong>{preschool.name}</strong>
          </p>
          <address>
            <SiteLink href={preschool.mapUrl}>
              {preschool.address.line1}
              <br />
              {preschool.address.line2}
            </SiteLink>
          </address>
          <p>
            <strong>Phone:</strong>{" "}
            <SiteLink href={preschool.phoneHref}>{preschool.phone}</SiteLink>
          </p>
          <p>
            <strong>Email:</strong>{" "}
            <SiteLink href={preschool.emailHref}>{preschool.email}</SiteLink>
          </p>
          <p>
            <SiteLink href={preschool.facebook}>Facebook</SiteLink>
            {" · "}
            <SiteLink href={preschool.instagram}>Instagram</SiteLink>
          </p>
        </div>
      </div>
    </section>
  );
}
