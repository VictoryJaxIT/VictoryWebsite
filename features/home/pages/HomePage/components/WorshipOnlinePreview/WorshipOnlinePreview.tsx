/**
 * @edit-guide
 * Click-to-play fallback for Victory's existing worship playlist. This does not
 * detect live status or claim the first item is the latest stream. See features/home/streaming.md.
 */
"use client";

import { useState } from "react";
import Image from "next/image";
import { heroConfig } from "@/features/home/config/hero";
import styles from "./WorshipOnlinePreview.module.css";

export function WorshipOnlinePreview({ onPlay }: { onPlay: () => void }) {
  const [playing, setPlaying] = useState(false);
  const { online } = heroConfig;
  return (
    <div className={styles.preview}>
      {playing ? (
        <iframe
          className={styles.player}
          src={`https://www.youtube-nocookie.com/embed/videoseries?list=${online.playlistId}&autoplay=1&rel=0`}
          title="Victory Lutheran worship service playlist"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          className={styles.poster}
          type="button"
          onClick={() => {
            setPlaying(true);
            onPlay();
          }}
          aria-label="Play Victory worship playlist"
        >
          <Image
            src={online.poster}
            alt=""
            fill
            unoptimized
            sizes="(max-width: 767px) 100vw, 550px"
          />
          <span className={styles.play} aria-hidden="true">
            ▶
          </span>
          <span className={styles.caption}>Watch a worship service</span>
        </button>
      )}
      <a className={styles.fallback} href={online.channelUrl}>
        Open live & recent services on YouTube ↗
      </a>
    </div>
  );
}
