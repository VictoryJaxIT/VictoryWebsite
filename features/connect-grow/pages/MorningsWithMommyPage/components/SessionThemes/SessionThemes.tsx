/** @edit-guide Mornings with Mommy section. Edit layout here and program details in ../../config/program.ts. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import Image from "next/image";
import { themes } from "../../config/program";
export function SessionThemes() {
  return (
    <SectionFrame id="session-themes" tone="mist">
      <SectionHeading
        id="session-themes"
        eyebrow="Explore Together"
        title="Session Themes"
      >
        Stories, songs, arts and crafts, sensory play and a snack. Each morning
        brings a new theme to explore. Check the registration form for available
        sessions.
      </SectionHeading>
      <div className="tw:grid tw:gap-5 tw:sm:grid-cols-2 tw:lg:grid-cols-4">
        {themes.map((theme) => (
          <article
            key={theme.title}
            className="tw:overflow-hidden tw:rounded-[28px] tw:bg-white"
          >
            <Image
              src={theme.image}
              alt={theme.title + " session artwork"}
              width={1024}
              height={732}
              unoptimized
              className="tw:block tw:h-auto tw:w-full"
            />
            <div className="tw:p-5">
              <h3 className="tw:mb-3 tw:font-heading tw:text-2xl">
                {theme.title}
              </h3>
              <p className="tw:mb-1 tw:text-sm">{theme.date}</p>
              <p className="tw:mb-0 tw:text-sm tw:font-medium tw:text-victory-blue">
                9:30am
              </p>
            </div>
          </article>
        ))}
      </div>
    </SectionFrame>
  );
}
