/**
 * @edit-guide
 * Sticky publish bar for dashboard editors: unsaved-changes status, problems to fix, discard and
 * publish. Also warns before leaving the page with unpublished changes.
 */
"use client";

import { useEffect } from "react";
import { ui } from "../../lib/ui";
import { timeAgo } from "../../lib/format";

export function SaveBar({
  dirty,
  saving,
  problems,
  error,
  savedAt,
  updatedBy,
  onSave,
  onDiscard,
  viewHref = "/",
}: {
  dirty: boolean;
  saving: boolean;
  problems: string[];
  error: string;
  savedAt: string | null;
  updatedBy: string | null;
  onSave: () => void;
  onDiscard: () => void;
  viewHref?: string;
}) {
  useEffect(() => {
    if (!dirty) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  return (
    <div className="tw:sticky tw:bottom-0 tw:z-20 tw:-mx-4 tw:mt-10 tw:border-0 tw:border-t tw:border-solid tw:border-[#e4ded3] tw:bg-[#fbfaf7]/95 tw:px-4 tw:py-3 tw:backdrop-blur tw:md:-mx-10 tw:md:px-10">
      {(problems.length > 0 || error) && dirty && (
        <div className={ui.errorBox + " tw:mb-3"} role="alert">
          {error && <p className="tw:m-0">{error}</p>}
          {problems.length > 0 && (
            <>
              <p className="tw:m-0 tw:font-semibold">
                Fix these before publishing:
              </p>
              <ul className="tw:m-0 tw:mt-1 tw:pl-5">
                {problems.map((problem) => (
                  <li key={problem}>{problem}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
      <div className="tw:flex tw:flex-wrap tw:items-center tw:justify-between tw:gap-3">
        <p
          className="tw:m-0 tw:text-[13.5px] tw:text-[#5b5449]"
          aria-live="polite"
        >
          {saving ? (
            "Publishing…"
          ) : dirty ? (
            <span className="tw:font-semibold tw:text-[#8a5a00]">
              ● Unpublished changes
            </span>
          ) : savedAt ? (
            <>
              <span className="tw:font-semibold tw:text-[#2f7d4a]">
                ✓ Live on the website
              </span>
              {" · "}last updated {timeAgo(savedAt)}
              {updatedBy ? ` by ${updatedBy}` : ""}
            </>
          ) : (
            "Showing the original website content. Publish to make your first change."
          )}
        </p>
        <div className="tw:flex tw:flex-wrap tw:gap-2">
          {!dirty && (
            <a
              className={ui.secondary}
              href={viewHref}
              target="_blank"
              rel="noreferrer"
            >
              View on website ↗
            </a>
          )}
          {dirty && (
            <button
              type="button"
              className={ui.secondary}
              onClick={onDiscard}
              disabled={saving}
            >
              Discard changes
            </button>
          )}
          <button
            type="button"
            className={ui.primary}
            onClick={onSave}
            disabled={!dirty || saving || problems.length > 0}
          >
            {saving ? "Publishing…" : "Publish changes"}
          </button>
        </div>
      </div>
    </div>
  );
}
