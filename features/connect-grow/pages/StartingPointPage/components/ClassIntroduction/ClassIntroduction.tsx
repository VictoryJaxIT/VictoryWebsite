/** @edit-guide Starting Point ClassIntroduction content and Tailwind presentation. Use shared content primitives for consistent layout. */
import Image from "next/image";
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionGroup } from "@/components/content/ActionGroup";
export function ClassIntroduction() {
  return (
    <SectionFrame id="foundation">
      <div className="tw:grid tw:items-center tw:gap-7 tw:md:grid-cols-2 tw:md:gap-12">
        <div>
          <SectionHeading
            id="foundation"
            eyebrow="A Firm Foundation"
            title="Learn About God's Word"
          >
            Starting Point is a Bible study that provides an overview of
            Christianity&apos;s teachings and prepares you for church membership
            at Victory Lutheran Church.
          </SectionHeading>
          <p className="tw:mb-4 tw:leading-relaxed">
            Together, we explore foundational Christian doctrines to give you
            confidence in God&apos;s love for you in Christ Jesus.
          </p>
          <p className="tw:mb-5 tw:leading-relaxed">
            Get to know our pastor and members of the Victory family, while
            giving our pastor the opportunity to get to know you and your
            spiritual needs.
          </p>
          <ActionGroup
            primary={{ href: "#register", label: "Join Starting Point" }}
            secondary={[{ href: "/beliefs/", label: "Explore Our Beliefs" }]}
          />
        </div>
        <Image
          src="/assets/victory/d6bd1a8c8874-DSC_0179-683x1024.jpg"
          alt="A pastor teaching a class at Victory"
          width={683}
          height={1024}
          unoptimized
          sizes="(max-width: 767px) 100vw, 480px"
          className="tw:mx-auto tw:block tw:h-auto tw:max-h-[560px] tw:w-auto tw:max-w-full tw:rounded-[28px]"
        />
      </div>
    </SectionFrame>
  );
}
