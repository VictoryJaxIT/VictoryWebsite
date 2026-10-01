/** @edit-guide AdultStudiesSection layout for /connect/. Class copy and schedules live in ../../config/classes.ts. */
import Image from "next/image";
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { SectionPhoto } from "@/components/content/SectionPhoto";
import { ActionGroup } from "@/components/content/ActionGroup";
import { adultClasses } from "../../config/classes";
export function AdultStudiesSection() {
  const studies = adultClasses.filter(
    (item) => item.title !== "Starting Point" && item.title !== "GriefShare",
  );
  return (
    <SectionFrame id="adultClasses" tone="mist">
      <div className="tw:grid tw:items-start tw:gap-7 tw:md:grid-cols-2 tw:md:gap-12">
        <div className="tw:space-y-6">
          <SectionPhoto
            src="/assets/victory/b564590ea5e9-bible-class-1024x683.jpg"
            alt="Bible class at Victory"
          />
          <figure className="tw:m-0 tw:flex tw:items-center tw:gap-5 tw:rounded-[28px] tw:bg-white tw:p-5">
            <Image
              src="/assets/victory/be4a49d2a7b1-koehler-christian-doctrine.avif"
              alt="A Summary of Christian Doctrine book cover"
              width={120}
              height={180}
              unoptimized
              className="tw:h-40 tw:w-24 tw:shrink-0 tw:object-contain"
            />
            <figcaption className="tw:text-sm tw:leading-relaxed">
              <span className="tw:mb-2 tw:block tw:font-heading tw:text-xl tw:text-victory-ink">
                Digging Deeper
              </span>
              Explore Christian teaching together with Edward W. A.
              Koehler&apos;s <em>A Summary of Christian Doctrine.</em>
            </figcaption>
          </figure>
        </div>
        <div>
          <SectionHeading
            id="adultClasses"
            eyebrow="Classes for Adults"
            title="Grow in the Word."
          />
          <div className="tw:space-y-6">
            {studies.map((item) => (
              <article key={item.title}>
                <h3 className="tw:mb-1 tw:font-heading tw:text-2xl">
                  {item.title}
                </h3>
                <p className="tw:mb-2 tw:text-sm tw:font-medium tw:text-victory-blue">
                  {item.schedule}
                </p>
                <p className="tw:mb-0 tw:leading-relaxed">{item.description}</p>
              </article>
            ))}
          </div>
          <div className="tw:mt-5">
            <ActionGroup
              primary={{ href: "/contact/", label: "Find Your Bible Study" }}
            />
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
