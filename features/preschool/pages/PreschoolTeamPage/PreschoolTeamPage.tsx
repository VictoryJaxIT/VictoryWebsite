/** @edit-guide /preschool/team/ composition. Staff bios and contact facts live in ../../config/program.ts. */
import { SiteLink } from "@/components/navigation/SiteLink";
import { PreschoolPage } from "../../components/PreschoolPage";
import { PreschoolSection } from "../../components/PreschoolSection";
import { images, preschool, team } from "../../config/program";
import styles from "./PreschoolTeamPage.module.css";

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

        <div className={styles.grid}>
          {team.map((member) => (
            <article key={member.name} className={styles.card}>
              <div className={styles.header}>
                <div className={styles.portraitWrap}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={member.image}
                    alt={`Portrait of ${member.name}`}
                    loading="lazy"
                    className={styles.portrait}
                  />
                </div>
                <div className={styles.identity}>
                  <p className={styles.role}>{member.role}</p>
                  <h3 className={styles.name}>{member.name}</h3>
                </div>
              </div>

              <details className={styles.bio}>
                <summary className={styles.summary}>Read bio</summary>
                <div className={styles.body}>
                  <p>{member.bio}</p>
                </div>
              </details>
            </article>
          ))}
        </div>
      </PreschoolSection>
    </PreschoolPage>
  );
}
