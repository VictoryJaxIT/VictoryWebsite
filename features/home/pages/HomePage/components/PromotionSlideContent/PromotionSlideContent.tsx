/**
 * @edit-guide
 * Promotion slide content (featured events, preschool and any slides staff add). Staff edit copy
 * and destinations at /admin/homepage; this component owns their shared presentation.
 */
import Image from "next/image";
import Link from "next/link";

import type { PromotionSlide } from "@/types/site-content";

export function PromotionSlideContent({
  promotion,
  headingLevel: Heading = "h2",
}: {
  promotion: PromotionSlide;
  headingLevel?: "h1" | "h2";
}) {
  const hasButton = Boolean(promotion.link && promotion.linkLabel);
  const showArtwork = promotion.showArtwork && Boolean(promotion.artwork);
  const linkContent = (
    <>
      {promotion.linkLabel} <span aria-hidden="true">→</span>
    </>
  );
  return (
    <div
      className={
        "tw:grid tw:items-center tw:gap-5 tw:text-center tw:md:gap-12 " +
        (!showArtwork
          ? "tw:mx-auto tw:max-w-[700px] tw:grid-cols-1"
          : "tw:grid-cols-1 tw:md:grid-cols-2 tw:md:text-left")
      }
    >
      <div>
        {promotion.eyebrow && (
          <p className="tw:mb-4 tw:font-label tw:text-[13px] tw:font-semibold tw:tracking-[0.14em] tw:uppercase">
            {promotion.eyebrow}
          </p>
        )}
        <Heading className="tw:mb-[26px] tw:text-[42px] tw:md:text-[clamp(40px,4.5vw,64px)] tw:leading-[1.08] tw:text-white tw:text-balance tw:[text-shadow:0_2px_12px_#0005]">
          {promotion.title}
        </Heading>
        {promotion.description && (
          <p className="tw:mb-3 tw:text-[19px] tw:md:text-[23px]">
            {promotion.description}
          </p>
        )}
        {promotion.detail && (
          <p className="tw:mb-[18px] tw:text-[15px] tw:md:mb-6 tw:md:text-[17px]">
            {promotion.detail}
          </p>
        )}
        {!hasButton ? null : promotion.link.startsWith("/") ? (
          <Link
            className="tw:inline-flex tw:items-center tw:gap-4 tw:rounded-[30px] tw:bg-victory-gold tw:px-[25px] tw:py-[13px] tw:text-base tw:font-semibold tw:text-[#172e3f] tw:no-underline tw:hover:bg-[#ffd181] tw:hover:text-[#172e3f]"
            href={promotion.link}
          >
            {linkContent}
          </Link>
        ) : (
          <a
            className="tw:inline-flex tw:items-center tw:gap-4 tw:rounded-[30px] tw:bg-victory-gold tw:px-[25px] tw:py-[13px] tw:text-base tw:font-semibold tw:text-[#172e3f] tw:no-underline tw:hover:bg-[#ffd181] tw:hover:text-[#172e3f]"
            href={promotion.link}
          >
            {linkContent}
          </a>
        )}
        {promotion.secondaryLink && promotion.secondaryLabel && (
          <Link
            className="tw:inline-block tw:px-5 tw:py-[14px] tw:text-white tw:underline-offset-[5px] tw:hover:text-victory-gold"
            href={promotion.secondaryLink}
          >
            {promotion.secondaryLabel}
          </Link>
        )}
      </div>
      {showArtwork && (
        <Image
          className="tw:h-[180px] tw:w-full tw:rounded-[22px] tw:object-contain tw:md:h-[300px]"
          src={promotion.artwork}
          alt={promotion.artworkAlt}
          width={1024}
          height={768}
          unoptimized
          sizes="(max-width: 767px) 90vw, 520px"
        />
      )}
    </div>
  );
}
