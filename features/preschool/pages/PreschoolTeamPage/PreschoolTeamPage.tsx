/** @edit-guide /preschool/team/ composition. Staff bios and contact facts live in ../../config/program.ts. */
import { SiteLink } from "@/components/navigation/SiteLink";
import { PreschoolGrid } from "../../components/PreschoolGrid";
import { PreschoolPage } from "../../components/PreschoolPage";
import { PreschoolSection } from "../../components/PreschoolSection";
import { images, preschool, team } from "../../config/program";

export function PreschoolTeamPage() {
  return (
    <PreschoolPage
      title="Meet Our Team"
      eyebrow={preschool.shortName}
      intro="Loving teachers who know each child by name and point every day back to Jesus."
      image={images.sign}
    >
      <PreschoolSection
        id="preschool-lead-team"
        eyebrow={preschool.shortName}
        title="2026-2027 Lead Team"
        intro={preschool.ministryNote}
      >
        <p>
          <strong>Director Contact:</strong> Preschool Cell{" "}
          <SiteLink href={preschool.phoneHref} className="preschool-text-link">
            {preschool.phone}
          </SiteLink>
          ,{" "}
          <SiteLink href={preschool.emailHref} className="preschool-text-link">
            {preschool.email}
          </SiteLink>
        </p>

        <PreschoolGrid columns={2}>
          {team.map((member) => (
            <article key={member.name} className="preschool-note">
              <div className="preschool-member">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="preschool-portrait"
                />
                <div>
                  <p className="preschool-member-role">{member.role}</p>
                  <h3>{member.name}</h3>
                </div>
              </div>
              <p>{member.bio}</p>
            </article>
          ))}
        </PreschoolGrid>
      </PreschoolSection>
    </PreschoolPage>
  );
}
