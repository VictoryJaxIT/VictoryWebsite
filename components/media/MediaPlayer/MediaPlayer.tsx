/**
 * @edit-guide
 * Shared sermon audio controls, playback speed and copy/download actions. Edit controls here and appearance in MediaPlayer.css.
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
      <audio ref={audio} controls preload="none" src={src} />
      <div className="media-actions">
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
