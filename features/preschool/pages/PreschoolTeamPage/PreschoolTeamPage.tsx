/** @edit-guide /preschool/team/ composition. Staff bios and contact facts live in ../../config/program.ts. */
import { PageHero } from "@/components/content/PageHero";
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { SiteLink } from "@/components/navigation/SiteLink";
import { pageHeroes } from "@/config/pageHeroes";
import { PreschoolSubnav } from "../../components/PreschoolSubnav";
import { PreschoolContact } from "../../components/PreschoolContact";
import { preschool, team } from "../../config/program";

export function PreschoolTeamPage() {
  return (
    <main id="content">
      <PageHero
        title={pageHeroes["/preschool/team/"].title}
        eyebrow={preschool.shortName}
        image={pageHeroes["/preschool/team/"].image}
      />
      <PreschoolSubnav />

      <SectionFrame id="preschool-lead-team" tone="white">
        <SectionHeading
          id="preschool-lead-team"
          eyebrow={preschool.shortName}
          title="2026-2027 Lead Team"
        >
          {preschool.ministryNote}
        </SectionHeading>

        <p className="tw:mb-8 tw:text-base tw:leading-relaxed tw:text-victory-text">
          <span className="tw:font-semibold tw:text-victory-ink">
            Director Contact:
          </span>{" "}
          Preschool Cell{" "}
          <SiteLink
            href={preschool.phoneHref}
            className="tw:font-medium tw:text-victory-blue tw:underline tw:underline-offset-4 tw:hover:text-victory-ink"
          >
            {preschool.phone}
          </SiteLink>
          ,{" "}
          <SiteLink
            href={preschool.emailHref}
            className="tw:font-medium tw:text-victory-blue tw:underline tw:underline-offset-4 tw:hover:text-victory-ink"
          >
            {preschool.email}
          </SiteLink>
        </p>

        <div className="tw:grid tw:gap-6 tw:md:grid-cols-2 tw:md:gap-8">
          {team.map((member) => (
            <article
              key={member.name}
              className="tw:flex tw:flex-col tw:rounded-[28px] tw:bg-victory-mist tw:p-6 tw:md:p-8"
            >
              <div className="tw:mb-5 tw:flex tw:items-center tw:gap-5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={member.image}
                  alt={member.name}
                  loading="lazy"
                  className="tw:h-24 tw:w-24 tw:shrink-0 tw:rounded-full tw:object-cover tw:object-top"
                />
                <div>
                  <p className="tw:mb-1 tw:font-label tw:text-xs tw:font-semibold tw:tracking-[0.16em] tw:text-victory-blue tw:uppercase">
                    {member.role}
                  </p>
                  <h3 className="tw:mb-0 tw:font-heading tw:text-2xl tw:leading-tight tw:text-victory-ink tw:md:text-3xl">
                    {member.name}
                  </h3>
                </div>
              </div>
              <p className="tw:mb-0 tw:leading-relaxed tw:text-victory-text">
                {member.bio}
              </p>
            </article>
          ))}
        </div>
      </SectionFrame>

      <PreschoolContact tone="mist" />
    </main>
  );
}
