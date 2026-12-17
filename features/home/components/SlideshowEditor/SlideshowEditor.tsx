/** @edit-guide Staff workflow pilot. Draft edits stay in memory; published test copies stay in this browser. */
"use client";

import { useCallback, useState, type ChangeEvent } from "react";
import { parseSlideshow } from "@/lib/slideshow/schema";
import { HeroSlideshow } from "../../pages/HomePage/components/HeroSlideshow";
import { focalPositions, type Slide, type Slideshow } from "@/types/slideshow";

const names = {
  welcome: "Welcome",
  worship: "In-person worship",
  online: "Worship online",
  event: "Featured event",
  preschool: "Preschool",
};
const textFields = [
  ["heading", "Heading", 100],
  ["eyebrow", "Small heading", 80],
  ["description", "Description", 280],
  ["buttonLabel", "Button label", 80],
  ["buttonHref", "Button link", 500],
] as const;
const localKey = "victory-slideshow-pilot-v1";
const inputClass =
  "tw:mt-1 tw:block tw:w-full tw:rounded-lg tw:border tw:border-solid tw:border-slate-400 tw:bg-white tw:px-3 tw:py-2 tw:text-slate-950";
const buttonClass =
  "tw:rounded-lg tw:border tw:border-solid tw:border-slate-400 tw:bg-white tw:px-4 tw:py-2 tw:font-semibold tw:text-slate-950 tw:enabled:hover:bg-slate-100 tw:disabled:opacity-50";
const primaryClass =
  "tw:rounded-lg tw:border-0 tw:bg-[#143a4c] tw:px-4 tw:py-2 tw:font-semibold tw:text-white tw:enabled:hover:bg-[#22546a] tw:disabled:opacity-50";

type Copies = { published: Slideshow; previous: Slideshow | null };

function loadCopies(initial: Slideshow): Copies {
  try {
    const stored = localStorage.getItem(localKey);
    if (stored) {
      const raw = JSON.parse(stored);
      const published = parseSlideshow(raw?.published);
      const previous =
        raw?.previous === null ? null : parseSlideshow(raw?.previous);
      if (published) return { published, previous };
    }
  } catch {
    // Browser storage can be disabled. The editor is still available for preview.
  }
  return { published: initial, previous: null };
}

function validationMessage(slideshow: Slideshow) {
  if (!slideshow.slides.some((slide) => slide.visible))
    return "Keep at least one slide visible.";
  for (const slide of slideshow.slides) {
    if (!slide.heading.trim() || !slide.buttonLabel.trim())
      return `Add a heading and button label for ${names[slide.id]}.`;
    if (slide.image && !slide.imageAlt.trim())
      return `Add a photo description for ${names[slide.id]}.`;
    if (
      !/^(?:\/(?!\/)|https:\/\/)[^\s\\<>]+$/.test(slide.buttonHref) &&
      slide.buttonHref !== "/"
    )
      return `Use a website path or a full HTTPS link for ${names[slide.id]}.`;
    try {
      const url = new URL(slide.buttonHref, "https://victorylutheran.org");
      if (url.username || url.password || !url.hostname)
        return `Check the button link for ${names[slide.id]}.`;
    } catch {
      return `Check the button link for ${names[slide.id]}.`;
    }
  }
  return parseSlideshow(slideshow)
    ? ""
    : "Check slide settings, photo format and timing before previewing.";
}

export function SlideshowEditor({ initial }: { initial: Slideshow }) {
  const [copies, setCopies] = useState<Copies>({
    published: initial,
    previous: null,
  });
  const [draft, setDraft] = useState(initial);
  const [selected, setSelected] = useState<Slide["id"]>("welcome");
  const [view, setView] = useState<"edit" | "preview" | "published">("edit");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [loadingPhoto, setLoadingPhoto] = useState(false);
  const [ready, setReady] = useState(false);

  const restoreSession = useCallback(
    (element: HTMLDivElement | null) => {
      if (!element) return;
      const stored = loadCopies(initial);
      setCopies(stored);
      setDraft(stored.published);
      setReady(true);
    },
    [initial],
  );

  const slide = draft.slides.find((item) => item.id === selected)!;
  const dirty = draft !== copies.published;

  function update(id: Slide["id"], fields: Partial<Slide>) {
    if (fields.order !== undefined) {
      setDraft((current) => {
        const ordered = [...current.slides].sort((a, b) => a.order - b.order);
        const index = ordered.findIndex((item) => item.id === id);
        const [moved] = ordered.splice(index, 1);
        ordered.splice(fields.order! - 1, 0, moved);
        return {
          ...current,
          slides: ordered.map((item, i) => ({ ...item, order: i + 1 })),
        };
      });
      setError("");
      setNotice("");
      return;
    }
    setDraft((current) => ({
      ...current,
      slides: current.slides.map((item) =>
        item.id === id ? { ...item, ...fields } : item,
      ),
    }));
    setError("");
    setNotice("");
  }

  function upload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    if (!/^image\/(?:jpeg|png|webp)$/.test(file.type) || file.size > 750_000) {
      setError(
        "For this local test, choose a JPEG, PNG, or WebP under 750 KB.",
      );
      return;
    }
    setLoadingPhoto(true);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string")
        update(selected, { image: reader.result, imageAlt: "" });
      setLoadingPhoto(false);
    };
    reader.onerror = () => {
      setError("The photo could not be read. Choose it again.");
      setLoadingPhoto(false);
    };
    reader.readAsDataURL(file);
  }

  function showPreview() {
    const problem = validationMessage(draft);
    setError(problem);
    if (!problem) setView("preview");
  }

  function save(next: Copies, message: string) {
    const problem = validationMessage(next.published);
    if (problem) {
      setError(problem);
      return;
    }
    try {
      localStorage.setItem(localKey, JSON.stringify(next));
      setCopies(next);
      setDraft(next.published);
      setNotice(message);
      setError("");
      setView("published");
    } catch {
      setError(
        "This browser could not save the test copy. Try a smaller photo.",
      );
    }
  }

  const visible = view === "published" ? copies.published : draft;
  const preview = {
    ...visible,
    slides: visible.slides
      .filter((item) => item.visible)
      .sort((a, b) => a.order - b.order),
  };

  return (
    <section
      id="content"
      className="tw:min-h-screen tw:bg-[#f0f5f6] tw:pt-6 tw:pb-14 tw:text-slate-950"
    >
      <div ref={restoreSession} className="tw:hidden" />
      <div className="tw:mx-auto tw:max-w-4xl tw:px-4">
        <h1 className="tw:mb-2 tw:text-4xl tw:font-semibold">
          Edit website slideshow
        </h1>
        <p className="tw:mb-6">
          Staff pilot. Publishing saves only in this browser; the public
          homepage stays unchanged.
        </p>
        {notice && (
          <p
            role="status"
            className="tw:mb-4 tw:rounded-lg tw:bg-emerald-100 tw:p-3"
          >
            {notice}
          </p>
        )}
        {error && (
          <p
            role="alert"
            className="tw:mb-4 tw:rounded-lg tw:bg-red-100 tw:p-3"
          >
            {error}
          </p>
        )}
        {view === "edit" ? (
          <fieldset
            disabled={!ready}
            aria-label="Slide editor"
            className="tw:min-w-0 tw:rounded-xl tw:border-0 tw:bg-white tw:p-5 tw:shadow-sm"
          >
            <label className="tw:block">
              Slide
              <select
                className={inputClass}
                aria-label="Slide"
                value={selected}
                onChange={(event) =>
                  setSelected(event.target.value as Slide["id"])
                }
              >
                {draft.slides.map((item) => (
                  <option key={item.id} value={item.id}>
                    {names[item.id]}
                  </option>
                ))}
              </select>
            </label>
            <div className="tw:mt-4 tw:grid tw:gap-4 tw:md:grid-cols-2">
              <label className="tw:block">
                Heading
                <input
                  className={inputClass}
                  maxLength={100}
                  value={slide.heading}
                  onChange={(event) =>
                    update(selected, { heading: event.target.value })
                  }
                />
              </label>
              <label className="tw:block">
                Change photo
                <input
                  className={inputClass}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  onChange={upload}
                />
              </label>
              {slide.image && (
                <div className="tw:md:col-span-2">
                  <label className="tw:block">
                    Photo description
                    <input
                      className={inputClass}
                      value={slide.imageAlt}
                      maxLength={180}
                      onChange={(event) =>
                        update(selected, { imageAlt: event.target.value })
                      }
                    />
                  </label>
                  <button
                    className={buttonClass + " tw:mt-2"}
                    type="button"
                    onClick={() =>
                      update(selected, { image: null, imageAlt: "" })
                    }
                  >
                    Use original photo
                  </button>
                </div>
              )}
              <label className="tw:block">
                Photo crop
                <select
                  className={inputClass}
                  aria-label="Photo crop"
                  value={slide.focal}
                  onChange={(event) =>
                    update(selected, {
                      focal: event.target.value as Slide["focal"],
                    })
                  }
                >
                  {focalPositions.map((focal) => (
                    <option key={focal} value={focal}>
                      {focal[0].toUpperCase() + focal.slice(1)}
                    </option>
                  ))}
                </select>
              </label>
              <label className="tw:block">
                Description
                <textarea
                  className={inputClass}
                  rows={2}
                  maxLength={280}
                  value={slide.description}
                  onChange={(event) =>
                    update(selected, { description: event.target.value })
                  }
                />
              </label>
            </div>
            <details className="tw:mt-5">
              <summary className="tw:cursor-pointer tw:font-semibold">
                More slide settings
              </summary>
              <div className="tw:mt-3 tw:grid tw:gap-4 tw:md:grid-cols-2">
                {textFields
                  .slice(1)
                  .filter(([field]) => field !== "description")
                  .map(([field, label, limit]) => (
                    <label key={field}>
                      {label}
                      <input
                        className={inputClass}
                        maxLength={limit}
                        value={slide[field]}
                        onChange={(event) =>
                          update(selected, { [field]: event.target.value })
                        }
                      />
                    </label>
                  ))}
                <label>
                  Slide position
                  <select
                    className={inputClass}
                    aria-label="Slide position"
                    value={slide.order}
                    onChange={(event) =>
                      update(selected, { order: Number(event.target.value) })
                    }
                  >
                    {draft.slides.map((_, index) => (
                      <option key={index}>{index + 1}</option>
                    ))}
                  </select>
                </label>
                <label className="tw:flex tw:items-center tw:gap-2">
                  <input
                    type="checkbox"
                    checked={slide.visible}
                    onChange={(event) =>
                      update(selected, { visible: event.target.checked })
                    }
                  />{" "}
                  Show slide
                </label>
                <label>
                  Seconds per slide
                  <select
                    className={inputClass}
                    aria-label="Seconds per slide"
                    value={draft.intervalMs}
                    onChange={(event) =>
                      setDraft({
                        ...draft,
                        intervalMs: Number(event.target.value),
                      })
                    }
                  >
                    {[3000, 5000, 8000, 10000, 15000, 30000].map((ms) => (
                      <option key={ms} value={ms}>
                        {ms / 1000}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </details>
            <div className="tw:mt-6 tw:flex tw:flex-wrap tw:gap-3">
              <button
                className={primaryClass}
                type="button"
                disabled={loadingPhoto}
                onClick={showPreview}
              >
                Preview
              </button>
              <button
                className={buttonClass}
                type="button"
                onClick={() => setView("published")}
              >
                View published
              </button>
            </div>
          </fieldset>
        ) : (
          <>
            <div className="tw:mb-4 tw:flex tw:flex-wrap tw:gap-3">
              <button
                className={buttonClass}
                type="button"
                onClick={() => {
                  setError("");
                  setView("edit");
                }}
              >
                Back to editing
              </button>
              {view === "preview" && (
                <button
                  className={primaryClass}
                  type="button"
                  disabled={!dirty}
                  onClick={() =>
                    save(
                      { published: draft, previous: copies.published },
                      "Test slideshow published.",
                    )
                  }
                >
                  Publish test slideshow
                </button>
              )}
              {view === "published" && copies.previous && (
                <button
                  className={buttonClass}
                  type="button"
                  onClick={() =>
                    save(
                      {
                        published: copies.previous!,
                        previous: copies.published,
                      },
                      "Previous test version restored.",
                    )
                  }
                >
                  Restore previous version
                </button>
              )}
            </div>
            <HeroSlideshow
              key={view}
              content={preview as unknown as import("@/types/site-content").HeroContent}
            />
          </>
        )}
      </div>
    </section>
  );
}
