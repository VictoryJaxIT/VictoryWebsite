/**
 * @edit-guide
 * Photo library (/admin/photos): upload photos (drag and drop or browse), describe, find and
 * delete them. Each photo's card is components/PhotoCard; uploads use lib/uploadPhoto.
 */
"use client";

import { useEffect, useRef, useState } from "react";
import type { MediaItem } from "@/types/site-content";
import { api, errorMessage } from "../../lib/api";
import { acceptedPhotoTypes, uploadPhoto } from "../../lib/uploadPhoto";
import { ui } from "../../lib/ui";
import { PageHeader } from "../../components/PageHeader";
import { PhotoCard } from "./components/PhotoCard";

type UploadStatus = {
  name: string;
  state: "working" | "done" | "failed";
  message?: string;
};

export function PhotoLibraryPage() {
  const [items, setItems] = useState<MediaItem[] | null>(null);
  const [error, setError] = useState("");
  const [uploads, setUploads] = useState<UploadStatus[]>([]);
  const [dragging, setDragging] = useState(false);
  const [filter, setFilter] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    api<{ items: MediaItem[] }>("/api/admin/media")
      .then((result) => setItems(result.items))
      .catch((caught) => setError(errorMessage(caught)));
  }, []);

  async function uploadAll(files: File[]) {
    const images = files.filter(
      (file) =>
        file.type.startsWith("image/") || /\.(heic|heif)$/i.test(file.name),
    );
    if (!images.length) return;
    setUploads(images.map((file) => ({ name: file.name, state: "working" })));
    // One at a time keeps large phone photos from overwhelming slow connections.
    for (const [index, file] of images.entries()) {
      try {
        const item = await uploadPhoto(file);
        setItems((list) => [item, ...(list ?? [])]);
        setUploads((list) =>
          list.map((u, i) => (i === index ? { ...u, state: "done" } : u)),
        );
      } catch (caught) {
        setUploads((list) =>
          list.map((u, i) =>
            i === index
              ? { ...u, state: "failed", message: errorMessage(caught) }
              : u,
          ),
        );
      }
    }
    if (fileInput.current) fileInput.current.value = "";
  }

  const query = filter.trim().toLowerCase();
  const visible = (items ?? []).filter(
    (item) =>
      !query ||
      item.filename.toLowerCase().includes(query) ||
      item.altText.toLowerCase().includes(query),
  );
  const working = uploads.some((upload) => upload.state === "working");

  return (
    <>
      <PageHeader
        title="Photo library"
        description="Upload photos here to use them on the website. Large photos are resized automatically, so photos straight from a phone or camera are fine."
      />

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          void uploadAll(Array.from(event.dataTransfer.files));
        }}
        className={`tw:rounded-2xl tw:border-2 tw:border-dashed tw:px-6 tw:py-10 tw:text-center tw:transition-colors ${dragging ? "tw:border-[#0366a5] tw:bg-[#e8f0fc]" : "tw:border-[#d0c7b7] tw:bg-white"}`}
      >
        <p className="tw:font-heading tw:text-[20px] tw:font-semibold tw:text-[#142f3f]">
          Drag photos here
        </p>
        <p className="tw:mt-1 tw:mb-4 tw:text-[14px] tw:text-[#6f685c]">
          JPEG, PNG, WebP or GIF. You can add several at once.
        </p>
        <button
          type="button"
          className={ui.primary}
          onClick={() => fileInput.current?.click()}
          disabled={working}
        >
          {working ? "Uploading…" : "Choose photos"}
        </button>
        <input
          ref={fileInput}
          type="file"
          multiple
          accept={acceptedPhotoTypes}
          className="tw:hidden"
          onChange={(event) =>
            void uploadAll(Array.from(event.target.files ?? []))
          }
        />
      </div>

      {uploads.length > 0 && (
        <ul
          className="tw:m-0 tw:mt-4 tw:grid tw:list-none tw:gap-1 tw:p-0 tw:text-[14px]"
          aria-live="polite"
        >
          {uploads.map((upload, index) => (
            <li
              key={`${upload.name}-${index}`}
              className={
                upload.state === "failed"
                  ? "tw:text-[#a3281a]"
                  : "tw:text-[#3f4a52]"
              }
            >
              {upload.state === "working"
                ? "⏳"
                : upload.state === "done"
                  ? "✓"
                  : "✕"}{" "}
              {upload.name}
              {upload.state === "done" &&
                " — uploaded. Add a description below."}
              {upload.message && ` — ${upload.message}`}
            </li>
          ))}
        </ul>
      )}

      {error && <p className={ui.errorBox + " tw:mt-6"}>{error}</p>}

      <div className="tw:mt-8 tw:mb-4 tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3">
        <h2 className={ui.sectionTitle}>
          {items
            ? `${items.length} photo${items.length === 1 ? "" : "s"}`
            : "Photos"}
        </h2>
        <input
          type="search"
          className={ui.input + " tw:max-w-[280px]"}
          placeholder="Search by name or description"
          aria-label="Search photos"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
        />
      </div>

      {items === null && !error && (
        <p className="tw:text-[14px] tw:text-[#6f685c]">Loading photos…</p>
      )}
      {items && visible.length === 0 && (
        <p className="tw:text-[14px] tw:text-[#6f685c]">
          {items.length
            ? "No photos match your search."
            : "No photos yet. Upload your first photo above."}
        </p>
      )}
      <ul className="tw:m-0 tw:grid tw:list-none tw:gap-4 tw:p-0 tw:sm:grid-cols-2 tw:lg:grid-cols-3">
        {visible.map((item) => (
          <PhotoCard
            key={item.id}
            item={item}
            onChanged={(next) =>
              setItems(
                (list) =>
                  list?.map((entry) => (entry.id === next.id ? next : entry)) ??
                  null,
              )
            }
            onDeleted={(id) =>
              setItems(
                (list) => list?.filter((entry) => entry.id !== id) ?? null,
              )
            }
          />
        ))}
      </ul>
    </>
  );
}
