/**
 * @edit-guide
 * One photo in the library: preview, details, description editing, copy link and delete.
 */
"use client";

import { useState } from "react";
import type { MediaItem } from "@/types/site-content";
import { api, errorMessage } from "../../../../lib/api";
import { formatBytes, formatDate } from "../../../../lib/format";
import { ui } from "../../../../lib/ui";

export function PhotoCard({
  item,
  onChanged,
  onDeleted,
}: {
  item: MediaItem;
  onChanged: (item: MediaItem) => void;
  onDeleted: (id: number) => void;
}) {
  const [alt, setAlt] = useState(item.altText);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const inUse = item.usedIn.length > 0;
  const altDirty = alt.trim() !== item.altText;

  async function saveAlt() {
    setBusy(true);
    setError("");
    try {
      await api(`/api/admin/media/${item.id}`, {
        method: "PATCH",
        body: JSON.stringify({ altText: alt }),
      });
      onChanged({ ...item, altText: alt.trim() });
      setMessage("Description saved.");
    } catch (caught) {
      setError(errorMessage(caught));
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (
      !window.confirm(
        `Delete “${item.filename}” from the library? This can’t be undone.`,
      )
    )
      return;
    setBusy(true);
    setError("");
    try {
      await api(`/api/admin/media/${item.id}`, { method: "DELETE" });
      onDeleted(item.id);
    } catch (caught) {
      setError(errorMessage(caught));
      setBusy(false);
    }
  }

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(
        new URL(item.url, window.location.origin).toString(),
      );
      setMessage("Link copied.");
    } catch {
      setError(
        "Couldn’t copy. Right-click the photo and choose “Copy image address”.",
      );
    }
  }

  return (
    <li className={`${ui.card} tw:flex tw:flex-col tw:overflow-hidden`}>
      <a
        href={item.url}
        target="_blank"
        rel="noreferrer"
        className="tw:relative tw:block tw:aspect-[4/3] tw:bg-[#e9e4da]"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- library preview */}
        <img
          src={item.url}
          alt={item.altText}
          loading="lazy"
          className="tw:absolute tw:inset-0 tw:size-full tw:object-cover"
        />
        {inUse && (
          <span className="tw:absolute tw:top-2 tw:left-2 tw:rounded-full tw:bg-[#142f3f]/90 tw:px-2.5 tw:py-1 tw:text-[11.5px] tw:font-semibold tw:text-white">
            In use
          </span>
        )}
      </a>
      <div className="tw:flex tw:flex-1 tw:flex-col tw:gap-3 tw:p-4">
        <div>
          <p
            className="tw:truncate tw:text-[14px] tw:font-semibold tw:text-[#1d2a33]"
            title={item.filename}
          >
            {item.filename}
          </p>
          <p className="tw:text-[12.5px] tw:text-[#8a8275]">
            {item.width && item.height ? `${item.width}×${item.height} · ` : ""}
            {formatBytes(item.sizeBytes)} · {formatDate(item.createdAt)}
            {item.uploadedBy ? ` · ${item.uploadedBy}` : ""}
          </p>
          {inUse && (
            <p className="tw:mt-1 tw:text-[12.5px] tw:text-[#2f7d4a]">
              Used on {item.usedIn.join(", ")}
            </p>
          )}
        </div>
        <div>
          <label className={ui.label} htmlFor={`alt-${item.id}`}>
            Description
          </label>
          <textarea
            id={`alt-${item.id}`}
            className={ui.input + " tw:min-h-[64px] tw:resize-y tw:text-[14px]"}
            value={alt}
            maxLength={300}
            placeholder="e.g. Children singing at the Christmas program"
            onChange={(event) => {
              setAlt(event.target.value);
              setMessage("");
            }}
          />
          {!item.altText && !altDirty && (
            <p className="tw:mt-1 tw:text-[12.5px] tw:text-[#8a5a00]">
              Add a short description for screen readers.
            </p>
          )}
        </div>
        {error && (
          <p className="tw:text-[13px] tw:text-[#a3281a]" role="alert">
            {error}
          </p>
        )}
        {message && !error && (
          <p className="tw:text-[13px] tw:text-[#2f7d4a]" role="status">
            {message}
          </p>
        )}
        <div className="tw:mt-auto tw:flex tw:flex-wrap tw:gap-2">
          {altDirty && (
            <button
              type="button"
              className={ui.primary + " tw:px-4 tw:py-2"}
              onClick={saveAlt}
              disabled={busy}
            >
              Save description
            </button>
          )}
          <button
            type="button"
            className={ui.secondary + " tw:px-3 tw:py-1.5 tw:text-[13px]"}
            onClick={copyLink}
          >
            Copy link
          </button>
          <button
            type="button"
            className={ui.danger + " tw:px-3 tw:py-1.5 tw:text-[13px]"}
            onClick={remove}
            disabled={busy || inUse}
            title={
              inUse
                ? "Replace this photo where it’s used before deleting it."
                : undefined
            }
          >
            Delete
          </button>
        </div>
      </div>
    </li>
  );
}
