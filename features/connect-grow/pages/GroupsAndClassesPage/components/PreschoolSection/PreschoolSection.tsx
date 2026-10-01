/** @edit-guide PreschoolSection layout for /connect/. Class copy and schedules live in ../../config/classes.ts. */
import Image from "next/image";
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionGroup } from "@/components/content/ActionGroup";
export function PreschoolSection() {
  return (
    <SectionFrame id="preschoolBox" tone="mist">
      <div className="tw:grid tw:items-center tw:gap-6 tw:md:grid-cols-2 tw:md:gap-12">
        <div className="tw:flex tw:items-center tw:gap-5 tw:md:gap-7">
          <Image
            src="/assets/victory/ad1243662015-2024-MG_8446-768x1024.jpg"
            alt="A teacher and child smiling in a Victory preschool classroom"
            width={768}
            height={1024}
            unoptimized
            className="tw:h-auto tw:w-28 tw:shrink-0 tw:rounded-[28px] tw:sm:w-44"
          />
          <SectionHeading
            id="preschoolBox"
            eyebrow="For Young Families"
            title="Victory Preschool"
          />
        </div>
        <div>
          <p className="tw:mb-4 tw:leading-relaxed">
            A place for your child to grow academically, socially, emotionally,
            physically and spiritually, rooted in God&apos;s love.
          </p>
          <div id="directorContact">
            <ActionGroup
              primary={{
                href: "https://www.victorypreschool.org/",
                label: "Explore Victory Preschool",
              }}
              secondary={[
                {
                  href: "mailto:director@victorylutheran.org",
                  label: "Contact Our Director",
                },
              ]}
            />
          </div>
        </div>
      </div>
    </SectionFrame>
  );
}
