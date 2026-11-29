/**
 * @edit-guide
 * Shared sermon audio controls, playback speed and copy/download actions. Edit controls here and Tailwind appearance here.
 */
"use client";
import { useRef, useState } from "react";
export function MediaPlayer({ src }: { src: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }
  return (
    <div className="media-player">
      <audio
        ref={audio}
        controls
        preload="none"
        src={src}
        className="tw:my-5 tw:w-full"
      />
      <div className="media-actions tw:flex tw:gap-[18px] tw:items-center tw:flex-wrap tw:text-[16px] tw:mb-6 tw:[&_button]:[font:inherit] tw:[&_select]:[font:inherit] tw:[&_button]:px-[10px] tw:[&_button]:py-[6px] tw:[&_select]:px-[10px] tw:[&_select]:py-[6px] tw:[&_button]:border tw:[&_select]:border tw:[&_button]:border-solid tw:[&_select]:border-solid tw:[&_button]:border-victory-blue tw:[&_select]:border-victory-blue tw:[&_button]:rounded-[5px] tw:[&_select]:rounded-[5px] tw:[&_button]:bg-white tw:[&_select]:bg-white tw:[&_button]:text-victory-blue tw:[&_select]:text-victory-blue">
        <label>
          Playback speed{" "}
          <select
            defaultValue="1"
            onChange={(e) => {
              if (audio.current)
                audio.current.playbackRate = Number(e.target.value);
            }}
          >
            {[0.75, 1, 1.25, 1.5, 2].map((rate) => (
              <option key={rate} value={rate}>
                {rate}×
              </option>
            ))}
          </select>
        </label>
        <a href={src} download>
          Download audio
        </a>
        <button onClick={copy}>
          {copied ? "Link copied" : "Copy episode link"}
        </button>
      </div>
    </div>
  );
}
