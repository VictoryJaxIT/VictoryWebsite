/**
 * @edit-guide
 * Announcement banner editor (/admin/announcement): the gold strip shown above the header on
 * every page. Public rendering lives in components/layout/AnnouncementBanner.
 */
"use client";

import { Field } from "../../components/Field";
import { PageHeader } from "../../components/PageHeader";
import { SaveBar } from "../../components/SaveBar";
import { Toggle } from "../../components/Toggle";
import { ui } from "../../lib/ui";
import { useContentEditor } from "../../lib/useContentEditor";

export function AnnouncementEditorPage() {
  const editor = useContentEditor("announcement");
  const value = editor.draft;

  return (
    <>
      <PageHeader
        title="Announcement banner"
        description="A gold strip across the top of every page. Use it for weather closures, schedule changes or a big upcoming event — and turn it off when it’s no longer needed."
      />
      {editor.loadError && <p className={ui.errorBox}>{editor.loadError}</p>}
      {editor.justSaved && (
        <p className={ui.successBox + " tw:mb-5"} role="status">
          Published!{" "}
          {value?.enabled
            ? "The banner is now showing on every page."
            : "The banner is now hidden."}
        </p>
      )}
      {!value && !editor.loadError && (
        <p className="tw:text-[15px] tw:text-[#6f685c]">Loading…</p>
      )}
      {value && (
        <>
          <section
            className={ui.card + " tw:overflow-hidden"}
            aria-label="Preview"
          >
            <p className="tw:border-0 tw:border-b tw:border-solid tw:border-[#efe9df] tw:px-5 tw:py-2.5 tw:font-label tw:text-[11.5px] tw:font-semibold tw:tracking-[0.12em] tw:text-[#8a8275] tw:uppercase">
              Preview
            </p>
            <div className="tw:bg-[#142f3f] tw:p-4">
              {value.enabled && value.text.trim() ? (
                <div className="tw:bg-victory-gold tw:px-3 tw:py-[5px] tw:text-center tw:text-[16px] tw:text-[#111]">
                  {value.text}{" "}
                  {value.linkLabel && value.href && (
                    <span className="tw:underline">
                      {value.linkLabel} <span aria-hidden="true">→</span>
                    </span>
                  )}
                </div>
              ) : (
                <p className="tw:py-1 tw:text-center tw:text-[14px] tw:text-white/70">
                  The banner is turned off, so nothing shows above the header.
                </p>
              )}
              <div
                className="tw:mt-2 tw:h-12 tw:rounded tw:bg-white/8"
                aria-hidden="true"
              />
            </div>
          </section>

          <section
            className={ui.card + " tw:mt-5 tw:grid tw:gap-5 tw:p-5 tw:md:p-6"}
          >
            <Toggle
              checked={value.enabled}
              onChange={(enabled) => editor.setDraft({ ...value, enabled })}
              label={value.enabled ? "Banner is on" : "Banner is off"}
            />
            <Field
              label="Message"
              hint="Keep it short so it fits on one line on phones (about 60 characters)."
              value={value.text}
              maxLength={200}
              onChange={(text) => editor.setDraft({ ...value, text })}
            />
            <div className="tw:grid tw:gap-5 tw:md:grid-cols-2">
              <Field
                label="Link text (optional)"
                hint="e.g. See details"
                value={value.linkLabel}
                maxLength={60}
                onChange={(linkLabel) =>
                  editor.setDraft({ ...value, linkLabel })
                }
              />
              <Field
                label="Link"
                hint="Start with / for a page on this site, or https:// for another website."
                value={value.href}
                onChange={(href) => editor.setDraft({ ...value, href })}
              />
            </div>
          </section>

          <SaveBar
            dirty={editor.dirty}
            saving={editor.saving}
            problems={editor.problems}
            error={editor.saveError}
            savedAt={editor.saved?.updatedAt ?? null}
            updatedBy={editor.saved?.updatedBy ?? null}
            onSave={() => void editor.save()}
            onDiscard={editor.discard}
          />
        </>
      )}
    </>
  );
}
