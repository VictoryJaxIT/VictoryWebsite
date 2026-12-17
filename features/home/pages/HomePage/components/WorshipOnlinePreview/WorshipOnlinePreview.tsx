/**
 * @edit-guide
 * Click-to-play fallback for Victory's existing worship playlist. This does not
 * detect live status or claim the first item is the latest stream. See features/home/streaming.md.
 */
"use client";

import { useState } from "react";
import Image from "next/image";
import type { OnlineSlide } from "@/types/site-content";

export function WorshipOnlinePreview({
  slide: online,
  onPlay,
}: {
  slide: OnlineSlide;
  onPlay: () => void;
}) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="tw:min-w-0 tw:w-full">
      {playing ? (
        <iframe
          className="tw:block tw:aspect-video tw:w-full tw:rounded-[22px] tw:border-0 tw:bg-black"
          src={`https://www.youtube-nocookie.com/embed/videoseries?list=${online.playlistId}&autoplay=1&rel=0`}
          title="Victory Lutheran worship service playlist"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button
          className="tw:group tw:relative tw:block tw:aspect-video tw:w-full tw:overflow-hidden tw:rounded-[22px] tw:border tw:border-solid tw:border-white/40 tw:bg-[#122b3d] tw:p-0 tw:text-white"
          type="button"
          onClick={() => {
            setPlaying(true);
            onPlay();
          }}
          aria-label="Play Victory worship playlist"
        >
          <Image
            className="tw:object-cover tw:brightness-[0.68]"
            src={online.poster || online.image}
            alt=""
            fill
            unoptimized
            sizes="(max-width: 767px) 100vw, 550px"
          />
          <span
            className="tw:absolute tw:top-1/2 tw:left-1/2 tw:grid tw:size-16 tw:-translate-x-1/2 tw:-translate-y-1/2 tw:place-items-center tw:rounded-full tw:bg-victory-gold tw:pl-1 tw:text-[25px] tw:text-[#163045] tw:group-hover:bg-[#ffd181]"
            aria-hidden="true"
          >
            ▶
          </span>
          <span className="tw:absolute tw:right-0 tw:bottom-4 tw:left-0 tw:text-center tw:text-[15px] tw:font-semibold tw:[text-shadow:0_1px_5px_#000]">
            Watch a worship service
          </span>
        </button>
      )}
      {online.channelUrl && (
        <a
          className="tw:mt-3 tw:block tw:text-center tw:text-[13px] tw:text-white tw:underline-offset-4 tw:hover:text-victory-gold"
          href={online.channelUrl}
        >
          Open live & recent services on YouTube ↗
        </a>
      )}
    </div>
  );
}
