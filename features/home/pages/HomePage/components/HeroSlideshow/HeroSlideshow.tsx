/**
 * @edit-guide
 * Homepage slideshow composition and rotation. Staff edit slides at /admin/homepage; the page
 * passes the saved slides in (defaults: features/home/config/hero.ts). Video behavior lives in
 * WorshipOnlinePreview.
 */
"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import type { HeroContent, HeroSlide, ImageFocus } from "@/types/site-content";
import { SlideshowControls } from "../SlideshowControls";
import { WorshipOnlinePreview } from "../WorshipOnlinePreview";
import { PromotionSlideContent } from "../PromotionSlideContent";
import styles from "./HeroSlideshow.module.css";

// Literal class names so Tailwind can find them. "bottom" keeps the preschool slide's phone framing.
const focusClasses: Record<ImageFocus, string> = {
  center: "tw:object-[center_35%]",
  top: "tw:object-top",
  bottom:
    "tw:object-[center_35%] tw:max-md:object-bottom tw:max-md:scale-120 tw:max-md:origin-bottom",
};
const buttonClass =
  "tw:inline-flex tw:items-center tw:gap-5 tw:px-[25px] tw:py-[13px] tw:rounded-[30px] tw:no-underline tw:text-[16px] tw:font-semibold tw:bg-victory-gold tw:text-[#172e3f] tw:hover:bg-[#ffd181] tw:hover:text-[#172e3f]";

function SlideLink({
  href,
  className,
  children,
}: {
  href: string;
  className: string;
  children: React.ReactNode;
}) {
  return href.startsWith("/") ? (
    <Link className={className} href={href}>
      {children}
    </Link>
  ) : (
    <a className={className} href={href}>
      {children}
    </a>
  );
}
const mediaQuery = "(prefers-reduced-motion: reduce)";
function subscribeMotion(callback: () => void) {
  const query = window.matchMedia(mediaQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export function HeroSlideshow({ content }: { content: HeroContent }) {
  const slides = content.slides.filter((slide) => slide.enabled);
  const slideTitles = slides.map((slide) => slide.title);
  const intervalMs = content.intervalSeconds * 1000;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const touchStart = useRef<number | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(mediaQuery).matches,
    () => true,
  );
  const rotating =
    slides.length > 1 &&
    !paused &&
    !hovered &&
    !focused &&
    !videoPlaying &&
    !reducedMotion;

  // ACCESSIBILITY: automatic movement stops during interaction and video playback.
  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => {
      if (!document.hidden)
        setActive((index) => (index + 1) % slideTitles.length);
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [rotating, intervalMs, slideTitles.length]);

  function select(index: number) {
    setActive((index + slideTitles.length) % slideTitles.length);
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
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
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
      <div
        className="tw:grid tw:min-h-[660px] tw:md:min-h-[clamp(675px,50vw,960px)]"
        aria-live={rotating ? "off" : "polite"}
      >
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            id={`home-slide-${index + 1}`}
            aria-hidden={active !== index}
            inert={active !== index}
            data-active={active === index}
            className={`${styles.slide} tw:relative tw:isolate tw:grid tw:[grid-area:1/1] tw:items-center tw:min-h-[660px] tw:px-[22px] tw:pt-[150px] tw:pb-[100px] tw:md:min-h-[clamp(675px,50vw,960px)] tw:md:px-[60px] tw:md:pt-[185px]`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slides.length}: ${slide.title}`}
          >
            <Image
              src={slide.image}
              alt=""
              fill
              unoptimized
              sizes="100vw"
              loading="eager"
              className="tw:hidden tw:min-[1921px]:block tw:min-[1921px]:object-cover tw:min-[1921px]:blur-[24px] tw:min-[1921px]:brightness-[0.65] tw:min-[1921px]:scale-105 tw:-z-3"
            />
            <Image
              src={slide.image}
              alt=""
              fill
              unoptimized
              sizes="100vw"
              loading="eager"
              className={`tw:object-cover tw:-z-2 tw:min-[1921px]:max-w-[1920px] tw:min-[1921px]:mx-auto tw:min-[1921px]:[mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] ${focusClasses[slide.imageFocus]}`}
            />
            <div className="tw:absolute tw:inset-0 tw:-z-1 tw:bg-[linear-gradient(180deg,#00000040,#00000080)]" />
            <div
              className={`tw:w-full tw:max-w-[1140px] tw:m-auto tw:text-center tw:[&_p]:text-white ${slide.kind === "online" ? "tw:grid tw:grid-cols-1 tw:gap-6 tw:items-center tw:md:grid-cols-[1fr_1.1fr] tw:md:gap-12 tw:md:text-left" : ""}`}
            >
              <SlideBody
                slide={slide}
                // The first visible slide carries the page's main heading.
                headingLevel={index === 0 ? "h1" : "h2"}
                videoVisible={active === index}
                onPlay={() => {
                  setVideoPlaying(true);
                  setPaused(true);
                }}
              />
            </div>
          </div>
        ))}
      </div>
      <SlideshowControls
        titles={slideTitles}
        active={active}
        onSelect={select}
        paused={paused || reducedMotion || videoPlaying}
        rotationDisabled={reducedMotion || videoPlaying}
        onTogglePause={() => setPaused((value) => !value)}
      />
    </section>
  );
}

function SlideBody({
  slide,
  headingLevel: Heading,
  videoVisible,
  onPlay,
}: {
  slide: HeroSlide;
  headingLevel: "h1" | "h2";
  videoVisible: boolean;
  onPlay: () => void;
}) {
  switch (slide.kind) {
    case "welcome":
      return (
        <div className="tw:py-[45px]">
          <Heading className="tw:text-[48px] tw:md:text-[clamp(40px,4.5vw,64px)] tw:leading-[1.08] tw:text-white tw:text-balance tw:mb-[26px] tw:[text-shadow:0_2px_12px_#0005]">
            {slide.title}
          </Heading>
          {slide.link && slide.buttonLabel && (
            <SlideLink className={buttonClass} href={slide.link}>
              {slide.buttonLabel} <span aria-hidden="true">→</span>
            </SlideLink>
          )}
        </div>
      );
    case "worship":
      return (
        <div className="tw:py-[25px] tw:md:py-0 tw:max-md:[&_p:first-child]:text-[16px]">
          {slide.eyebrow && (
            <p className="tw:mb-[18px] tw:font-label tw:text-[13px] tw:font-semibold tw:tracking-[0.14em] tw:uppercase">
              {slide.eyebrow}
            </p>
          )}
          <Heading className="tw:text-[42px] tw:md:text-[clamp(40px,4.5vw,64px)] tw:leading-[1.08] tw:text-white tw:text-balance tw:mb-[18px] tw:[text-shadow:0_2px_12px_#0005]">
            {slide.title}
          </Heading>
          {slide.times.length > 0 && (
            <p className="tw:mb-[10px] tw:text-[32px] tw:md:text-[clamp(28px,3vw,40px)] tw:font-semibold">
              {slide.times.join(" & ")}
            </p>
          )}
          {slide.classes && <p className="tw:mb-4">{slide.classes}</p>}
          {slide.location && (
            <p className="tw:mb-4 tw:text-[16px]">{slide.location}</p>
          )}
          {slide.link && slide.buttonLabel && (
            <SlideLink className={buttonClass} href={slide.link}>
              {slide.buttonLabel} <span aria-hidden="true">→</span>
            </SlideLink>
          )}
        </div>
      );
    case "online":
      return (
        <>
          <div className="tw:[&_p]:max-w-[420px] tw:max-md:[&_p]:mx-auto">
            {slide.eyebrow && (
              <p className="tw:mb-3 tw:md:mb-[18px] tw:font-label tw:text-[16px] tw:md:text-[13px] tw:font-semibold tw:tracking-[0.14em] tw:uppercase">
                {slide.eyebrow}
              </p>
            )}
            <Heading className="tw:text-[42px] tw:md:text-[clamp(40px,4.5vw,64px)] tw:leading-[1.08] tw:text-white tw:text-balance tw:mb-[14px] tw:md:mb-[26px] tw:[text-shadow:0_2px_12px_#0005]">
              {slide.title}
            </Heading>
            {slide.schedule && (
              <p className="tw:text-[16px] tw:md:text-[19px]">
                {slide.schedule}
              </p>
            )}
            {slide.channelUrl && (
              <a
                className="tw:text-white tw:text-[15px] tw:underline-offset-[5px] tw:hover:text-victory-gold"
                href={slide.channelUrl}
              >
                Live & recent services on YouTube{" "}
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </div>
          {videoVisible && (
            <WorshipOnlinePreview slide={slide} onPlay={onPlay} />
          )}
        </>
      );
    case "promotion":
      return <PromotionSlideContent promotion={slide} headingLevel={Heading} />;
  }
}
