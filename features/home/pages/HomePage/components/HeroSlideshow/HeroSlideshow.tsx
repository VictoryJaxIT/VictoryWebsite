/**
 * @edit-guide
 * Homepage slideshow composition and rotation. Editable content is supplied by the
 * server. Fixed layouts and video behavior belong to the homepage components.
 */
"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import defaults from "@/features/home/config/slideshow-defaults.json";
import { parseSlideshow } from "@/lib/slideshow/schema";
import type { Slide, Slideshow } from "@/types/slideshow";
import { heroConfig } from "@/features/home/config/hero";
import { SlideshowControls } from "../SlideshowControls";
import { WorshipOnlinePreview } from "../WorshipOnlinePreview";
import { PromotionSlideContent } from "../PromotionSlideContent";
import styles from "./HeroSlideshow.module.css";

const slideImages = {
  welcome: heroConfig.welcome.image,
  worship: heroConfig.worship.image,
  online: heroConfig.online.poster,
  event: heroConfig.event.background,
  preschool: heroConfig.preschool.background,
};
const focalStyles = {
  default: undefined,
  top: "center top",
  center: "center center",
  bottom: "center bottom",
  left: "left center",
  right: "right center",
};
const mediaQuery = "(prefers-reduced-motion: reduce)";
function subscribeMotion(callback: () => void) {
  const query = window.matchMedia(mediaQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export function HeroSlideshow({
  slideshow = parseSlideshow(defaults)!,
  initialSlideId,
}: {
  slideshow?: Slideshow;
  initialSlideId?: Slide["id"];
}) {
  const slides = slideshow.slides;
  const count = slides.length;
  const [selected, setActive] = useState(() =>
    Math.max(
      0,
      slides.findIndex((slide) => slide.id === initialSlideId),
    ),
  );
  const active = selected % count;
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [failedImages, setFailedImages] = useState<ReadonlySet<string>>(
    new Set(),
  );
  const touchStart = useRef<number | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(mediaQuery).matches,
    () => true,
  );
  const rotating =
    count > 1 &&
    !paused &&
    !hovered &&
    !focused &&
    !videoPlaying &&
    !reducedMotion;

  // ACCESSIBILITY: automatic movement stops during interaction and video playback.
  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((index) => (index + 1) % count);
    }, slideshow.intervalMs);
    return () => window.clearInterval(timer);
  }, [count, rotating, slideshow.intervalMs]);

  function select(index: number) {
    setActive((index + count) % count);
    setPaused(true);
    setVideoPlaying(false); // Switching slides unmounts the player, stopping its audio.
  }

  return (
    <section
      className="tw:relative tw:isolate tw:overflow-hidden tw:bg-[#142f3f] tw:text-white"
      aria-label="Welcome and worship at Victory"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false);
      }}
      onKeyDown={(event) => {
        if (
          count > 1 &&
          (event.key === "ArrowLeft" || event.key === "ArrowRight")
        ) {
          event.preventDefault();
          select(active + (event.key === "ArrowRight" ? 1 : -1));
        }
      }}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        if (touchStart.current !== null) {
          const distance = touchStart.current - event.changedTouches[0].clientX;
          if (Math.abs(distance) > 60) select(active + (distance > 0 ? 1 : -1));
        }
        touchStart.current = null;
      }}
    >
      {!slides.some((slide) => slide.id === "welcome") && (
        <h1 className="tw:sr-only">Victory Lutheran Church</h1>
      )}
      <div
        className="tw:grid tw:min-h-[660px] tw:md:min-h-[clamp(675px,50vw,960px)]"
        aria-live={rotating ? "off" : "polite"}
      >
        {slides.map((slide, index) => {
          const { id, heading, eyebrow, description, buttonLabel, buttonHref } =
            slide;
          const customImage =
            slide.image && !failedImages.has(slide.image) ? slide.image : null;
          const image = customImage ?? slideImages[id];
          const objectPosition = focalStyles[slide.focal];
          return (
            <div
              key={id}
              id={`home-slide-${index + 1}`}
              aria-hidden={active !== index}
              inert={active !== index}
              data-active={active === index}
              className={`${styles.slide} tw:relative tw:isolate tw:grid tw:[grid-area:1/1] tw:items-center tw:min-h-[660px] tw:px-[22px] tw:pt-[150px] tw:pb-[100px] tw:md:min-h-[clamp(675px,50vw,960px)] tw:md:px-[60px] tw:md:pt-[185px]`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${count}: ${heading}`}
            >
              <Image
                src={image}
                alt=""
                fill
                unoptimized
                sizes="100vw"
                loading="eager"
                className="tw:hidden tw:min-[1921px]:block tw:min-[1921px]:object-cover tw:min-[1921px]:blur-[24px] tw:min-[1921px]:brightness-[0.65] tw:min-[1921px]:scale-105 tw:-z-3"
              />
              <Image
                src={image}
                alt={!slide.image || customImage ? slide.imageAlt : ""}
                onError={
                  customImage
                    ? () => {
                        setFailedImages(
                          (failed) => new Set([...failed, customImage]),
                        );
                      }
                    : undefined
                }
                style={objectPosition ? { objectPosition } : undefined}
                fill
                unoptimized
                sizes="100vw"
                loading="eager"
                className={`tw:object-cover tw:object-[center_35%] tw:-z-2 tw:min-[1921px]:max-w-[1920px] tw:min-[1921px]:mx-auto tw:min-[1921px]:[mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] ${id === "preschool" ? "tw:max-md:object-bottom tw:max-md:scale-120 tw:max-md:origin-bottom" : ""}`}
              />
              <div className="tw:absolute tw:inset-0 tw:-z-1 tw:bg-[linear-gradient(180deg,#00000040,#00000080)]" />
              <div
                className={`tw:w-full tw:max-w-[1140px] tw:m-auto tw:text-center tw:[&_p]:text-white ${id === "online" ? "tw:grid tw:grid-cols-1 tw:gap-6 tw:items-center tw:md:grid-cols-[1fr_1.1fr] tw:md:gap-12 tw:md:text-left" : ""}`}
              >
                {(id === "event" || id === "preschool") && (
                  <PromotionSlideContent
                    promotion={{
                      ...heroConfig[id],
                      title: heading,
                      eyebrow,
                      description,
                      link: buttonHref,
                      linkLabel: buttonLabel,
                    }}
                  />
                )}
                {id === "welcome" && (
                  <div className="tw:py-[45px]">
                    {eyebrow && (
                      <p className="tw:mb-4 tw:font-label tw:text-[13px] tw:font-semibold tw:tracking-[0.14em] tw:uppercase">
                        {eyebrow}
                      </p>
                    )}
                    <h1 className="tw:text-[48px] tw:md:text-[clamp(40px,4.5vw,64px)] tw:leading-[1.08] tw:text-white tw:text-balance tw:mb-[26px] tw:[text-shadow:0_2px_12px_#0005]">
                      {heading}
                    </h1>
                    {description && <p className="tw:mb-4">{description}</p>}
                    <Link
                      className="tw:inline-flex tw:items-center tw:gap-5 tw:px-[25px] tw:py-[13px] tw:rounded-[30px] tw:no-underline tw:text-[16px] tw:font-semibold tw:bg-victory-gold tw:text-[#172e3f] tw:hover:bg-[#ffd181] tw:hover:text-[#172e3f]"
                      href={buttonHref}
                    >
                      {buttonLabel} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                )}
                {id === "worship" && (
                  <div className="tw:py-[25px] tw:md:py-0 tw:max-md:[&_p:first-child]:text-[16px]">
                    <p className="tw:mb-[18px] tw:font-label tw:text-[13px] tw:font-semibold tw:tracking-[0.14em] tw:uppercase">
                      {eyebrow}
                    </p>
                    <h2 className="tw:text-[42px] tw:md:text-[clamp(40px,4.5vw,64px)] tw:leading-[1.08] tw:text-white tw:text-balance tw:mb-[18px] tw:[text-shadow:0_2px_12px_#0005]">
                      {heading}
                    </h2>
                    <p className="tw:mb-[10px] tw:text-[32px] tw:md:text-[clamp(28px,3vw,40px)] tw:font-semibold">
                      {heroConfig.worship.times.join(" & ")}
                    </p>
                    {description && <p className="tw:mb-4">{description}</p>}
                    <p className="tw:mb-4">{heroConfig.worship.classes}</p>
                    <p className="tw:mb-4 tw:text-[16px]">
                      {heroConfig.worship.location}
                    </p>
                    <Link
                      className="tw:inline-flex tw:items-center tw:gap-5 tw:px-[25px] tw:py-[13px] tw:rounded-[30px] tw:no-underline tw:text-[16px] tw:font-semibold tw:bg-victory-gold tw:text-[#172e3f] tw:hover:bg-[#ffd181] tw:hover:text-[#172e3f]"
                      href={buttonHref}
                    >
                      {buttonLabel} <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                )}
                {id === "online" && (
                  <>
                    <div className="tw:[&_p]:max-w-[420px] tw:max-md:[&_p]:mx-auto">
                      <p className="tw:mb-3 tw:md:mb-[18px] tw:font-label tw:text-[16px] tw:md:text-[13px] tw:font-semibold tw:tracking-[0.14em] tw:uppercase">
                        {eyebrow}
                      </p>
                      <h2 className="tw:text-[42px] tw:md:text-[clamp(40px,4.5vw,64px)] tw:leading-[1.08] tw:text-white tw:text-balance tw:mb-[14px] tw:md:mb-[26px] tw:[text-shadow:0_2px_12px_#0005]">
                        {heading}
                      </h2>
                      <p className="tw:text-[16px] tw:md:text-[19px]">
                        {description}
                      </p>
                      <Link
                        className="tw:text-white tw:text-[15px] tw:underline-offset-[5px] tw:hover:text-victory-gold"
                        href={buttonHref}
                      >
                        {buttonLabel} <span aria-hidden="true">↗</span>
                      </Link>
                    </div>
                    {active === index && (
                      <WorshipOnlinePreview
                        poster={image}
                        onPlay={() => {
                          setVideoPlaying(true);
                          setPaused(true);
                        }}
                      />
                    )}
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {count > 1 && (
        <SlideshowControls
          titles={slides.map((slide) => slide.heading)}
          active={active}
          onSelect={select}
          paused={paused || reducedMotion || videoPlaying}
          rotationDisabled={reducedMotion || videoPlaying}
          onTogglePause={() => setPaused((value) => !value)}
        />
      )}
    </section>
  );
}
