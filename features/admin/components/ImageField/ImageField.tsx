/**
 * @edit-guide
 * Photo field for dashboard editors: shows the chosen photo and opens ImagePicker to change it.
 */
"use client";

import { useState } from "react";
import { ImagePicker } from "../ImagePicker";
import { ui } from "../../lib/ui";

export function ImageField({
  label,
  hint,
  value,
  onChange,
  aspect = "tw:aspect-video",
  fit = "tw:object-cover",
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (url: string, altText: string) => void;
  aspect?: string;
  fit?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <p className={ui.label}>{label}</p>
      <div className="tw:flex tw:flex-wrap tw:items-end tw:gap-3">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className={`tw:relative tw:w-[220px] tw:overflow-hidden tw:rounded-xl tw:border tw:border-solid tw:border-[#d8d0c2] tw:bg-[#e9e4da] tw:p-0 ${aspect}`}
          aria-label={`${value ? "Change" : "Choose"} ${label.toLowerCase()}`}
        >
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element -- editor preview
            <img
              src={value}
              alt=""
              className={`tw:absolute tw:inset-0 tw:size-full ${fit}`}
            />
          ) : (
            <span className="tw:absolute tw:inset-0 tw:grid tw:place-items-center tw:text-[13px] tw:font-semibold tw:text-[#6f685c]">
              No photo chosen
            </span>
          )}
        </button>
        <button
          type="button"
          className={ui.secondary}
          onClick={() => setOpen(true)}
        >
          {value ? "Change photo" : "Choose photo"}
        </button>
      </div>
      {hint && <p className={ui.hint}>{hint}</p>}
      <ImagePicker
        open={open}
        title={`Choose ${label.toLowerCase()}`}
        current={value}
        onClose={() => setOpen(false)}
        onSelect={(url, altText) => {
          onChange(url, altText);
          setOpen(false);
        }}
      />
    </div>
  );
}
