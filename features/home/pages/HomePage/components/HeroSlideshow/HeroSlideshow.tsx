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
      className={styles.slideshow}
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
      <div className={styles.slides} aria-live={rotating ? "off" : "polite"}>
        {slideTitles.map((title, index) => (
          <div
            key={title}
            id={`home-slide-${index + 1}`}
            aria-hidden={active !== index}
            inert={active !== index}
            data-active={active === index}
            className={styles.slide}
            role="group"
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${slideTitles.length}: ${title}`}
          >
            <Image
              src={
                index === 0
                  ? heroConfig.welcome.image
                  : index === 1
                    ? heroConfig.worship.image
                    : index === 2
                      ? heroConfig.online.poster
                      : index === 3
                        ? heroConfig.event.background
                        : heroConfig.preschool.background
              }
              alt=""
              fill
              unoptimized
              sizes="100vw"
              loading="eager"
              className={`${styles.background} ${index === 4 ? styles.preschoolBackground : ""}`}
            />
            <div className={styles.shade} />
            <div
              className={`${styles.content} ${index === 2 ? styles.online : ""}`}
            >
              {index === 3 && (
                <PromotionSlideContent promotion={heroConfig.event} />
              )}
              {index === 4 && (
                <PromotionSlideContent promotion={heroConfig.preschool} />
              )}
              {index === 0 && (
                <div className={styles.welcome}>
                  <h1>{title}</h1>
                  <Link
                    className={styles.button}
                    href={heroConfig.welcome.link}
                  >
                    Plan Your Visit <span aria-hidden="true">→</span>
                  </Link>
                </div>
              )}
              {index === 1 && (
                <div className={styles.service}>
                  <p className={styles.eyebrow}>Sundays at Victory</p>
                  <h2>{title}</h2>
                  <p className={styles.times}>
                    {heroConfig.worship.times.join(" & ")}
                  </p>
                  <p>{heroConfig.worship.classes}</p>
                  <p className={styles.location}>
                    {heroConfig.worship.location}
                  </p>
                  <Link
                    className={styles.button}
                    href={heroConfig.worship.link}
                  >
                    Plan your visit <span aria-hidden="true">→</span>
                  </Link>
                </div>
              )}
              {index === 2 && (
                <>
                  <div className={styles.onlineCopy}>
                    <p className={styles.eyebrow}>Wherever you are</p>
                    <h2>{title}</h2>
                    <p>{heroConfig.online.schedule}</p>
                    <a
                      className={styles.textLink}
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
