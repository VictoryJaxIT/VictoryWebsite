/**
 * @edit-guide
 * Modal photo chooser: pick from the staff photo library, upload a new photo, or reuse one of
 * the original website photos. Library data comes from /api/admin/media.
 */
"use client";

import { useEffect, useRef, useState } from "react";
import { defaultHeroContent } from "@/features/home/config/hero";
import type { MediaItem } from "@/types/site-content";
import { api, errorMessage } from "../../lib/api";
import { acceptedPhotoTypes, uploadPhoto } from "../../lib/uploadPhoto";
import { ui } from "../../lib/ui";

const originalPhotos = Array.from(
  new Set(
    defaultHeroContent.slides.flatMap((slide) => [
      slide.image,
      slide.kind === "promotion" ? slide.artwork : "",
    ]),
  ),
).filter(Boolean);

export function ImagePicker({
  open,
  title,
  current,
  onClose,
  onSelect,
}: {
  open: boolean;
  title: string;
  current?: string;
  onClose: () => void;
  onSelect: (url: string, altText: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const [tab, setTab] = useState<"library" | "original">("library");
  const [items, setItems] = useState<MediaItem[] | null>(null);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    if (open && !element.open) element.showModal();
    if (!open && element.open) element.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    api<{ items: MediaItem[] }>("/api/admin/media")
      .then((result) => {
        setItems(result.items);
        setError("");
      })
      .catch((caught) => setError(errorMessage(caught)));
  }, [open]);

  async function upload(file: File) {
    setUploading(true);
    setError("");
    try {
      const item = await uploadPhoto(file);
      setItems((list) => [item, ...(list ?? [])]);
      onSelect(item.url, item.altText);
    } catch (caught) {
      setError(errorMessage(caught));
    } finally {
      setUploading(false);
      if (fileInput.current) fileInput.current.value = "";
    }
  }

  const query = filter.trim().toLowerCase();
  const visible = (items ?? []).filter(
    (item) =>
      !query ||
      item.filename.toLowerCase().includes(query) ||
      item.altText.toLowerCase().includes(query),
  );

  const tabClass = (active: boolean) =>
    `tw:rounded-full tw:border-0 tw:px-4 tw:py-1.5 tw:text-[13.5px] tw:font-semibold ${active ? "tw:bg-[#142f3f] tw:text-white" : "tw:bg-transparent tw:text-[#2c3a44] tw:hover:bg-[#f0ebe2]"}`;

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
      className="tw:m-auto tw:w-[min(960px,calc(100vw-24px))] tw:max-h-[calc(100vh-40px)] tw:overflow-hidden tw:rounded-2xl tw:border-0 tw:bg-[#fbfaf7] tw:p-0 tw:text-[#1d2a33] tw:shadow-2xl tw:backdrop:bg-[#0c1d28]/60"
      aria-label={title}
    >
      <div className="tw:flex tw:max-h-[calc(100vh-40px)] tw:flex-col">
        <div className="tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3 tw:border-0 tw:border-b tw:border-solid tw:border-[#e4ded3] tw:px-5 tw:py-4">
          <h2 className={ui.sectionTitle}>{title}</h2>
          <button
            type="button"
            className={ui.ghost + " tw:text-[20px]"}
            onClick={onClose}
            aria-label="Close"
          >
            ✕
          </button>
        </div>
        <div className="tw:flex tw:flex-wrap tw:items-center tw:gap-3 tw:px-5 tw:pt-4">
          <div
            className="tw:flex tw:gap-1 tw:rounded-full tw:bg-[#f0ebe2] tw:p-1"
            role="tablist"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === "library"}
              className={tabClass(tab === "library")}
              onClick={() => setTab("library")}
            >
              Photo library
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "original"}
              className={tabClass(tab === "original")}
              onClick={() => setTab("original")}
            >
              Original website photos
            </button>
          </div>
          {tab === "library" && (
            <>
              <input
                className={ui.input + " tw:max-w-[240px] tw:py-1.5"}
                type="search"
                placeholder="Search photos"
                aria-label="Search photos"
                value={filter}
                onChange={(event) => setFilter(event.target.value)}
              />
              <button
                type="button"
                className={ui.primary + " tw:ml-auto"}
                onClick={() => fileInput.current?.click()}
                disabled={uploading}
              >
                {uploading ? "Uploading…" : "↑ Upload new photo"}
              </button>
              <input
                ref={fileInput}
                type="file"
                accept={acceptedPhotoTypes}
                className="tw:hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) void upload(file);
                }}
              />
            </>
          )}
        </div>
        {error && (
          <p className={ui.errorBox + " tw:mx-5 tw:mt-3 tw:mb-0"}>{error}</p>
        )}
        <div className="tw:overflow-y-auto tw:px-5 tw:py-4">
          {tab === "library" && items === null && !error && (
            <p className="tw:text-[14px] tw:text-[#6f685c]">Loading photos…</p>
          )}
          {tab === "library" && items !== null && visible.length === 0 && (
            <div className="tw:rounded-xl tw:border-2 tw:border-dashed tw:border-[#d8d0c2] tw:px-6 tw:py-12 tw:text-center tw:text-[14px] tw:text-[#6f685c]">
              {items.length
                ? "No photos match your search."
                : "No photos uploaded yet. Use “Upload new photo” to add one."}
            </div>
          )}
          <div className="tw:grid tw:grid-cols-2 tw:gap-3 tw:sm:grid-cols-3 tw:md:grid-cols-4">
            {(tab === "library"
              ? visible.map((item) => ({
                  url: item.url,
                  alt: item.altText,
                  label: item.filename,
                }))
              : originalPhotos.map((url) => ({
                  url,
                  alt: "",
                  label: "Original website photo",
                }))
            ).map((photo) => (
              <button
                key={photo.url}
                type="button"
                onClick={() => onSelect(photo.url, photo.alt)}
                className={`tw:group tw:overflow-hidden tw:rounded-xl tw:border-2 tw:border-solid tw:bg-white tw:p-0 tw:text-left ${photo.url === current ? "tw:border-[#0366a5]" : "tw:border-transparent tw:hover:border-[#fdbe58]"}`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- library thumbnails */}
                <img
                  src={photo.url}
                  alt=""
                  loading="lazy"
                  className="tw:block tw:aspect-[4/3] tw:w-full tw:object-cover tw:bg-[#e9e4da]"
                />
                <span className="tw:block tw:truncate tw:px-2 tw:py-1.5 tw:text-[12.5px] tw:text-[#2c3a44]">
                  {photo.url === current ? "✓ Current · " : ""}
                  {photo.alt || photo.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </dialog>
  );
}
