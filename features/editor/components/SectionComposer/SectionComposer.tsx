/** @edit-guide Approved text-and-call-to-action section template for browser previews. */
"use client";
import { useState } from "react";
import { safeLink, type AddedSection } from "../../lib/model";
const field =
  "tw:block tw:w-full tw:my-2 tw:rounded-lg tw:border tw:border-slate-300 tw:p-2";
export function SectionComposer({
  sections,
  onChange,
}: {
  sections: AddedSection[];
  onChange: (sections: AddedSection[]) => void;
}) {
  const [editing, setEditing] = useState<AddedSection | null>(null);
  const [error, setError] = useState("");
  return (
    <details>
      <summary className="tw:font-semibold tw:cursor-pointer">
        Add a section
      </summary>
      <p className="tw:text-sm tw:my-2">
        Use the approved text and button layout. New sections appear at the
        bottom of this page.
      </p>
      {sections.map((s) => (
        <div key={s.id} className="tw:my-2">
          <button type="button" onClick={() => setEditing(s)}>
            {s.heading}
          </button>{" "}
          <button
            type="button"
            aria-label={"Remove " + s.heading}
            onClick={() => onChange(sections.filter((x) => x.id !== s.id))}
          >
            Remove
          </button>
        </div>
      ))}
      <button
        type="button"
        disabled={sections.length >= 20}
        onClick={() =>
          setEditing({
            id: crypto.randomUUID(),
            heading: "",
            text: "",
            buttonLabel: "",
            href: "",
            tone: "white",
          })
        }
      >
        New text section
      </button>
      {editing && (
        <div>
          <label>
            Section heading
            <input
              className={field}
              value={editing.heading}
              maxLength={200}
              onChange={(e) =>
                setEditing({ ...editing, heading: e.target.value })
              }
            />
          </label>
          <label>
            Section text
            <textarea
              className={field}
              rows={4}
              value={editing.text}
              maxLength={10000}
              onChange={(e) => setEditing({ ...editing, text: e.target.value })}
            />
          </label>
          <label>
            Button label (optional)
            <input
              className={field}
              value={editing.buttonLabel}
              maxLength={100}
              onChange={(e) =>
                setEditing({ ...editing, buttonLabel: e.target.value })
              }
            />
          </label>
          <label>
            Button destination
            <input
              className={field}
              value={editing.href}
              onChange={(e) => setEditing({ ...editing, href: e.target.value })}
            />
          </label>
          <label>
            Background
            <select
              className={field}
              value={editing.tone}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  tone: e.target.value as AddedSection["tone"],
                })
              }
            >
              <option value="white">White</option>
              <option value="mist">Soft blue</option>
            </select>
          </label>
          {error && <p role="alert">{error}</p>}
          <button
            type="button"
            onClick={() => {
              if (
                !editing.heading.trim() ||
                (editing.buttonLabel && !safeLink(editing.href))
              ) {
                setError(
                  "Add a heading and a valid destination for the button.",
                );
                return;
              }
              onChange([
                ...sections.filter((s) => s.id !== editing.id),
                editing,
              ]);
              setEditing(null);
              setError("");
            }}
          >
            Save section to draft
          </button>
        </div>
      )}
    </details>
  );
}
