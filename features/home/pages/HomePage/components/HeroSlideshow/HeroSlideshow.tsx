/**
 * @edit-guide
 * Homepage slideshow composition and rotation. Copy/images/times live in
 * features/home/config/hero.ts; video behavior lives in WorshipOnlinePreview.
 */
"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { heroConfig, slideTitles } from "@/features/home/config/hero";
import { SlideshowControls } from "../SlideshowControls";
import { WorshipOnlinePreview } from "../WorshipOnlinePreview";
import { PromotionSlideContent } from "../PromotionSlideContent";
import styles from "./HeroSlideshow.module.css";

const slideImages = [
  heroConfig.welcome.image,
  heroConfig.worship.image,
  heroConfig.online.poster,
  heroConfig.event.background,
  heroConfig.preschool.background,
];
const mediaQuery = "(prefers-reduced-motion: reduce)";
function subscribeMotion(callback: () => void) {
  const query = window.matchMedia(mediaQuery);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

export function HeroSlideshow() {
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
    !paused && !hovered && !focused && !videoPlaying && !reducedMotion;

  // ACCESSIBILITY: automatic movement stops during interaction and video playback.
  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => {
      if (!document.hidden)
        setActive((index) => (index + 1) % slideTitles.length);
    }, heroConfig.intervalMs);
    return () => window.clearInterval(timer);
  }, [rotating]);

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
        {slideTitles.map((title, index) => (
          <div
            key={title}
            id={`home-slide-${index + 1}`}
            aria-hidden={active !== index}
            inert={active !== index}
            data-active={active === index}
            className={`${styles.slide} tw:relative tw:isolate tw:grid tw:[grid-area:1/1] tw:items-center tw:min-h-[660px] tw:px-[22px] tw:pt-[150px] tw:pb-[100px] tw:md:min-h-[clamp(675px,50vw,960px)] tw:md:px-[60px] tw:md:pt-[185px]`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slideTitles.length}: ${title}`}
          >
            <Image
              src={slideImages[index]}
              alt=""
              fill
              unoptimized
              sizes="100vw"
              loading="eager"
              className="tw:hidden tw:min-[1921px]:block tw:min-[1921px]:object-cover tw:min-[1921px]:blur-[24px] tw:min-[1921px]:brightness-[0.65] tw:min-[1921px]:scale-105 tw:-z-3"
            />
            <Image
              src={slideImages[index]}
              alt=""
              fill
              unoptimized
              sizes="100vw"
              loading="eager"
              className={`tw:object-cover tw:object-[center_35%] tw:-z-2 tw:min-[1921px]:max-w-[1920px] tw:min-[1921px]:mx-auto tw:min-[1921px]:[mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)] ${index === 4 ? "tw:max-md:object-bottom tw:max-md:scale-120 tw:max-md:origin-bottom" : ""}`}
            />
            <div className="tw:absolute tw:inset-0 tw:-z-1 tw:bg-[linear-gradient(180deg,#0b243940_0%,#0b24394d_35%,#0b2439b3_100%)]" />
            <div
              className={`tw:w-full tw:max-w-[1140px] tw:m-auto tw:text-center tw:[&_p]:text-white ${index === 2 ? "tw:grid tw:grid-cols-1 tw:gap-6 tw:items-center tw:md:grid-cols-[1fr_1.1fr] tw:md:gap-12 tw:md:text-left" : ""}`}
            >
              {index === 3 && (
                <PromotionSlideContent promotion={heroConfig.event} />
              )}
              {index === 4 && (
                <PromotionSlideContent promotion={heroConfig.preschool} />
              )}
              {index === 0 && (
                <div className="tw:py-[45px]">
                  <h1 className="tw:text-[48px] tw:md:text-[clamp(40px,4.5vw,64px)] tw:leading-[1.08] tw:text-white tw:text-balance tw:mb-[26px] tw:[text-shadow:0_2px_12px_#0005]">
                    {title}
                  </h1>
                  <Link
                    className="tw:inline-flex tw:items-center tw:gap-5 tw:px-[25px] tw:py-[13px] tw:rounded-[30px] tw:no-underline tw:text-[16px] tw:font-semibold tw:bg-victory-gold tw:text-[#172e3f] tw:hover:bg-[#ffd181] tw:hover:text-[#172e3f]"
                    href={heroConfig.welcome.link}
                  >
                    Plan Your Visit <span aria-hidden="true">→</span>
                  </Link>
                </div>
              )}
              {index === 1 && (
                <div className="tw:py-[25px] tw:md:py-0 tw:max-md:[&_p:first-child]:text-[16px]">
                  <p className="tw:mb-[18px] tw:font-label tw:text-[13px] tw:font-semibold tw:tracking-[0.14em] tw:uppercase">
                    Sundays at Victory
                  </p>
                  <h2 className="tw:text-[42px] tw:md:text-[clamp(40px,4.5vw,64px)] tw:leading-[1.08] tw:text-white tw:text-balance tw:mb-[18px] tw:[text-shadow:0_2px_12px_#0005]">
                    {title}
                  </h2>
                  <p className="tw:mb-[10px] tw:text-[32px] tw:md:text-[clamp(28px,3vw,40px)] tw:font-semibold">
                    {heroConfig.worship.times.join(" & ")}
                  </p>
                  <p className="tw:mb-4">{heroConfig.worship.classes}</p>
                  <p className="tw:mb-4 tw:text-[16px]">
                    {heroConfig.worship.location}
                  </p>
                  <Link
                    className="tw:inline-flex tw:items-center tw:gap-5 tw:px-[25px] tw:py-[13px] tw:rounded-[30px] tw:no-underline tw:text-[16px] tw:font-semibold tw:bg-victory-gold tw:text-[#172e3f] tw:hover:bg-[#ffd181] tw:hover:text-[#172e3f]"
                    href={heroConfig.worship.link}
                  >
                    Plan your visit <span aria-hidden="true">→</span>
                  </Link>
                </div>
              )}
              {index === 2 && (
                <>
                  <div className="tw:[&_p]:max-w-[420px] tw:max-md:[&_p]:mx-auto">
                    <p className="tw:mb-3 tw:md:mb-[18px] tw:font-label tw:text-[16px] tw:md:text-[13px] tw:font-semibold tw:tracking-[0.14em] tw:uppercase">
                      Wherever you are
                    </p>
                    <h2 className="tw:text-[42px] tw:md:text-[clamp(40px,4.5vw,64px)] tw:leading-[1.08] tw:text-white tw:text-balance tw:mb-[14px] tw:md:mb-[26px] tw:[text-shadow:0_2px_12px_#0005]">
                      {title}
                    </h2>
                    <p className="tw:text-[16px] tw:md:text-[19px]">
                      {heroConfig.online.schedule}
                    </p>
                    <a
                      className="tw:text-white tw:text-[15px] tw:underline-offset-[5px] tw:hover:text-victory-gold"
                      href={heroConfig.online.channelUrl}
                    >
                      Live & recent services on YouTube{" "}
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                  {active === 2 && (
                    <WorshipOnlinePreview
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
