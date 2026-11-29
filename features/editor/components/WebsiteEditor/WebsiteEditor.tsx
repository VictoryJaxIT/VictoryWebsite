/** @edit-guide Staff workspace: page selection, validated local drafts, revisions and preview. Shared publication requires a separate authenticated storage adapter. */
"use client";
import { useCallback, useMemo, useRef, useState } from "react";
import { SlideshowEditor } from "@/features/home/components/SlideshowEditor";
import type { Slideshow } from "@/types/slideshow";
import { SectionComposer } from "../SectionComposer";
import { PageCanvas } from "../PageCanvas";
import {
  emptyCopy,
  parseCopy,
  safeImage,
  safeLink,
  storageKey,
  type Edit,
  type Saved,
  type SiteCopy,
  type Target,
} from "../../lib/model";
const input =
  "tw:block tw:w-full tw:mt-1 tw:rounded-lg tw:border tw:border-slate-300 tw:p-2 tw:bg-white tw:text-slate-950";
const button =
  "tw:rounded-lg tw:border tw:border-slate-300 tw:bg-white tw:px-3 tw:py-2 tw:text-slate-950 tw:disabled:opacity-40";
export function WebsiteEditor({
  initial,
  pages,
}: {
  initial: Slideshow;
  pages: { route: string; title: string }[];
}) {
  const [tab, setTab] = useState("pages");
  const [route, setRoute] = useState("/");
  const [width, setWidth] = useState(1100);
  const [mode, setMode] = useState("edit");
  const [saved, setSaved] = useState<Saved>({
    draft: emptyCopy(),
    published: emptyCopy(),
    history: [],
  });
  const [ready, setReady] = useState(false);
  const [targets, setTargets] = useState<Target[]>([]);
  const [selected, setSelected] = useState<Target | null>(null);
  const [warnings, setWarnings] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [undo, setUndo] = useState<SiteCopy[]>([]);
  const [redo, setRedo] = useState<SiteCopy[]>([]);
  const importInput = useRef<HTMLInputElement>(null);
  const hydrate = useCallback((node: HTMLDivElement | null) => {
    if (!node) return;
    try {
      const raw = JSON.parse(localStorage.getItem(storageKey) || "null");
      if (raw) {
        const draft = parseCopy(raw.draft),
          published = parseCopy(raw.published);
        if (draft && published)
          setSaved({
            draft,
            published,
            history: Array.isArray(raw.history)
              ? raw.history.map(parseCopy).filter(Boolean).slice(0, 3)
              : [],
          });
        else
          setMessage("Invalid browser copy ignored; original website loaded.");
      }
    } catch {
      setMessage("Browser storage is unavailable or invalid.");
    }
    setReady(true);
  }, []);
  const onTargets = useCallback((t: Target[]) => setTargets(t), []);
  const onSelect = useCallback((t: Target) => setSelected(t), []);
  const onWarnings = useCallback((w: string[]) => setWarnings(w), []);
  function persist(next: Saved) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setSaved(next);
      return true;
    } catch {
      setMessage(
        "Could not save. Browser storage may be full. Export your draft or use a smaller photo.",
      );
      return false;
    }
  }
  function change(draft: SiteCopy) {
    if (persist({ ...saved, draft })) {
      setUndo([...undo.slice(-19), saved.draft]);
      setRedo([]);
      setMessage("Draft saved in this browser.");
    }
  }
  function update(fields: Partial<Edit>) {
    if (!selected) return;
    const page = saved.draft.pages[
      selected.key.startsWith("main") ? route : "/__site/"
    ] || { edits: {} };
    change({
      ...saved.draft,
      pages: {
        ...saved.draft.pages,
        [selected.key.startsWith("main") ? route : "/__site/"]: {
          ...page,
          edits: {
            ...page.edits,
            [selected.key]: {
              ...page.edits[selected.key],
              baseline: selected.baseline,
              ...fields,
            },
          },
        },
      },
    });
  }
  function validated() {
    if (!parseCopy(saved.draft)) {
      setMessage(
        "Check photo descriptions and links before previewing or publishing.",
      );
      return false;
    }
    return true;
  }
  function publish() {
    if (!validated() || warnings.length) {
      setMessage("Resolve content warnings before publishing.");
      return;
    }
    if (
      persist({
        ...saved,
        published: structuredClone(saved.draft),
        history: [saved.published, ...saved.history].slice(0, 3),
      })
    ) {
      setMode("published");
      setMessage(
        "Test website published in this browser only. Public website unchanged.",
      );
    }
  }
  const editRoute = selected?.key.startsWith("main") ? route : "/__site/";
  const patch = selected
    ? saved.draft.pages[editRoute]?.edits[selected.key]
    : undefined;
  const value = (key: "text" | "href" | "src" | "alt") =>
    patch?.[key] ?? selected?.[key] ?? "";
  const visible = mode === "published" ? saved.published : saved.draft;
  const canvasPage = useMemo(
    () => ({
      ...visible.pages[route],
      edits: {
        ...visible.pages["/__site/"]?.edits,
        ...visible.pages[route]?.edits,
      },
    }),
    [visible, route],
  );
  function reset() {
    if (!selected) return;
    const page = saved.draft.pages[editRoute];
    if (!page) return;
    const edits = { ...page.edits };
    delete edits[selected.key];
    change({
      ...saved.draft,
      pages: { ...saved.draft.pages, [editRoute]: { ...page, edits } },
    });
  }
  return (
    <main className="tw:min-h-screen tw:bg-slate-100 tw:px-4 tw:pt-36 tw:pb-12 tw:text-slate-950">
      <div ref={hydrate} />
      <div className="tw:mx-auto tw:max-w-[1500px]">
        <h1 className="tw:text-4xl">Edit your website</h1>
        <p className="tw:my-3">
          Choose a page, then click what you want to change. Test publishing
          stays in this browser; it does not update the public site.
        </p>
        <div className="tw:flex tw:flex-wrap tw:gap-2 tw:mb-4">
          <button className={button} onClick={() => setTab("pages")}>
            Pages & site details
          </button>
          <button className={button} onClick={() => setTab("slides")}>
            Homepage slideshow
          </button>
        </div>
        {tab === "slides" ? (
          <SlideshowEditor initial={initial} />
        ) : (
          <fieldset disabled={!ready} className="tw:min-w-0 tw:border-0 tw:p-0">
            <div className="tw:flex tw:flex-wrap tw:items-end tw:gap-3 tw:rounded-xl tw:bg-white tw:p-4">
              <label>
                Page
                <select
                  className={input}
                  aria-label="Page"
                  value={route}
                  onChange={(e) => {
                    setRoute(e.target.value);
                    setSelected(null);
                    setTargets([]);
                  }}
                >
                  {pages.map((p) => (
                    <option key={p.route} value={p.route}>
                      {p.title}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Screen
                <select
                  className={input}
                  aria-label="Screen"
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value))}
                >
                  <option value={1100}>Desktop</option>
                  <option value={390}>Mobile</option>
                </select>
              </label>
              <button
                className={button}
                onClick={() => {
                  if (validated()) setMode("preview");
                }}
              >
                Preview
              </button>
              <button className={button} onClick={() => setMode("edit")}>
                Edit page
              </button>
              <button className={button} onClick={() => setMode("published")}>
                View published test
              </button>
              <button
                className={button + " tw:!bg-[#143a4c] tw:!text-white"}
                disabled={mode !== "preview"}
                onClick={publish}
              >
                Publish test website
              </button>
            </div>
            <p role="status" className="tw:my-3">
              {message || "Your live website is unchanged."}
            </p>
            {warnings.length > 0 && (
              <p role="alert" className="tw:bg-amber-100 tw:p-3">
                The source changed. Review or reset these edits:{" "}
                {warnings.join(", ")}
              </p>
            )}
            <div className="tw:grid tw:gap-4 tw:lg:grid-cols-[320px_minmax(0,1fr)]">
              <aside className="tw:rounded-xl tw:bg-white tw:p-4 tw:space-y-4">
                <p className="tw:font-semibold">
                  {mode === "edit"
                    ? "Click text, a photo or a link in the page."
                    : mode === "preview"
                      ? "Draft preview"
                      : "Published test copy"}
                </p>
                <label>
                  Or choose an item
                  <select
                    className={input}
                    aria-label="Choose an item"
                    value={selected?.key || ""}
                    onChange={(e) =>
                      setSelected(
                        targets.find((t) => t.key === e.target.value) || null,
                      )
                    }
                  >
                    <option value="">Select content</option>
                    {targets
                      .filter((t) => t.kind !== "section")
                      .map((t) => (
                        <option key={t.key} value={t.key}>
                          {t.key.startsWith("main")
                            ? "Page"
                            : "Site header/footer"}
                          : {t.label || t.kind}
                        </option>
                      ))}
                  </select>
                </label>
                {selected && mode === "edit" && (
                  <div className="tw:space-y-3">
                    <h2 className="tw:text-xl">
                      {selected.kind === "image"
                        ? "Edit photo"
                        : selected.kind === "section"
                          ? "Edit section"
                          : "Edit content"}
                    </h2>
                    {(selected.kind === "text" || selected.kind === "link") && (
                      <label className="tw:block">
                        Text
                        <textarea
                          aria-label="Text"
                          className={input}
                          rows={4}
                          maxLength={10000}
                          value={value("text")}
                          onChange={(e) => update({ text: e.target.value })}
                        />
                      </label>
                    )}
                    {selected.kind === "link" && (
                      <label className="tw:block">
                        Link destination
                        <input
                          className={input}
                          value={value("href")}
                          onChange={(e) => update({ href: e.target.value })}
                        />
                        {!safeLink(value("href")) && (
                          <span>
                            Use a site path, HTTPS address, email or phone link.
                          </span>
                        )}
                      </label>
                    )}
                    {selected.kind === "image" && (
                      <>
                        <label className="tw:block">
                          Choose photo
                          <input
                            className={input}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              if (
                                file.size > 750000 ||
                                !/^image\/(jpeg|png|webp)$/.test(file.type)
                              ) {
                                setMessage(
                                  "Choose a JPEG, PNG or WebP under 750 KB.",
                                );
                                return;
                              }
                              const reader = new FileReader();
                              reader.onload = () => {
                                const src = String(reader.result);
                                if (safeImage(src))
                                  update({ src, alt: value("alt") });
                              };
                              reader.readAsDataURL(file);
                            }}
                          />
                        </label>
                        <label className="tw:block">
                          Photo description
                          <input
                            className={input}
                            value={value("alt")}
                            maxLength={500}
                            onChange={(e) => update({ alt: e.target.value })}
                          />
                        </label>
                        <label className="tw:block">
                          Photo crop
                          <select
                            className={input}
                            value={patch?.crop || "center"}
                            onChange={(e) => update({ crop: e.target.value })}
                          >
                            {["center", "top", "bottom", "left", "right"].map(
                              (p) => (
                                <option key={p}>{p}</option>
                              ),
                            )}
                          </select>
                        </label>
                      </>
                    )}
                    <label className="tw:flex tw:gap-2">
                      <input
                        type="checkbox"
                        checked={patch?.hidden || false}
                        onChange={(e) => update({ hidden: e.target.checked })}
                      />
                      Hide this item
                    </label>
                    <button className={button} onClick={reset}>
                      Reset selected item
                    </button>
                  </div>
                )}
                <details>
                  <summary className="tw:cursor-pointer tw:font-semibold">
                    Page sections
                  </summary>
                  <p className="tw:text-sm">
                    Choose a section to hide it or change its position.
                    Slideshow controls are in Homepage slideshow.
                  </p>
                  {targets
                    .filter(
                      (t) => t.kind === "section" && t.key.startsWith("main"),
                    )
                    .map((t, i) => (
                      <div key={t.key} className="tw:my-2 tw:border-b tw:pb-2">
                        <button
                          className={button + " tw:w-full"}
                          onClick={() => setSelected(t)}
                        >
                          {t.label}
                        </button>
                        <label>
                          Position
                          <select
                            aria-label={"Position: " + t.label}
                            className={input}
                            value={
                              saved.draft.pages[route]?.edits[t.key]
                                ?.position ?? i
                            }
                            onChange={(e) => {
                              const page = saved.draft.pages[route] || {
                                edits: {},
                              };
                              const ordered = targets
                                .filter(
                                  (x) =>
                                    x.kind === "section" &&
                                    x.key.startsWith("main"),
                                )
                                .sort(
                                  (a, b) =>
                                    (page.edits[a.key]?.position ??
                                      targets.indexOf(a)) -
                                    (page.edits[b.key]?.position ??
                                      targets.indexOf(b)),
                                );
                              const from = ordered.findIndex(
                                (x) => x.key === t.key,
                              );
                              const [moved] = ordered.splice(from, 1);
                              ordered.splice(Number(e.target.value), 0, moved);
                              const edits = { ...page.edits };
                              ordered.forEach((x, n) => {
                                edits[x.key] = {
                                  ...edits[x.key],
                                  baseline: x.baseline,
                                  position: n,
                                };
                              });
                              change({
                                ...saved.draft,
                                pages: {
                                  ...saved.draft.pages,
                                  [route]: { ...page, edits },
                                },
                              });
                            }}
                          >
                            {targets
                              .filter(
                                (x) =>
                                  x.kind === "section" &&
                                  x.key.startsWith("main"),
                              )
                              .map((_, n) => (
                                <option key={n} value={n}>
                                  {n + 1}
                                </option>
                              ))}
                          </select>
                        </label>
                      </div>
                    ))}
                </details>
                <details>
                  <summary className="tw:font-semibold tw:cursor-pointer">
                    Page title
                  </summary>
                  <label>
                    Browser tab title
                    <input
                      className={input}
                      value={saved.draft.pages[route]?.title || ""}
                      placeholder={pages.find((p) => p.route === route)?.title}
                      maxLength={200}
                      onChange={(e) => {
                        const page = saved.draft.pages[route] || { edits: {} };
                        change({
                          ...saved.draft,
                          pages: {
                            ...saved.draft.pages,
                            [route]: { ...page, title: e.target.value },
                          },
                        });
                      }}
                    />
                  </label>
                  <p className="tw:text-sm">
                    Test preview only. Public page metadata remains unchanged.
                  </p>
                </details>
                <SectionComposer
                  sections={saved.draft.pages[route]?.additions || []}
                  onChange={(additions) => {
                    const page = saved.draft.pages[route] || { edits: {} };
                    change({
                      ...saved.draft,
                      pages: {
                        ...saved.draft.pages,
                        [route]: { ...page, additions },
                      },
                    });
                  }}
                />
                <details>
                  <summary className="tw:cursor-pointer tw:font-semibold">
                    History & backup
                  </summary>
                  <div className="tw:flex tw:flex-wrap tw:gap-2 tw:mt-3">
                    <button
                      className={button}
                      disabled={!undo.length}
                      onClick={() => {
                        const prior = undo.at(-1)!;
                        if (persist({ ...saved, draft: prior })) {
                          setRedo([...redo, saved.draft]);
                          setUndo(undo.slice(0, -1));
                        }
                      }}
                    >
                      Undo
                    </button>
                    <button
                      className={button}
                      disabled={!redo.length}
                      onClick={() => {
                        const next = redo.at(-1)!;
                        if (persist({ ...saved, draft: next })) {
                          setUndo([...undo, saved.draft]);
                          setRedo(redo.slice(0, -1));
                        }
                      }}
                    >
                      Redo
                    </button>
                    <button
                      className={button}
                      disabled={!saved.history.length}
                      onClick={() => {
                        const prior = saved.history[0];
                        if (
                          persist({
                            draft: prior,
                            published: prior,
                            history: [
                              saved.published,
                              ...saved.history.slice(1),
                            ].slice(0, 3),
                          })
                        ) {
                          setMode("published");
                          setMessage("Previous test version restored.");
                        }
                      }}
                    >
                      Restore previous version
                    </button>
                    <button
                      className={button}
                      onClick={() => {
                        const url = URL.createObjectURL(
                          new Blob([JSON.stringify(saved.draft, null, 2)], {
                            type: "application/json",
                          }),
                        );
                        const a = document.createElement("a");
                        a.href = url;
                        a.download = "victory-website-draft.json";
                        a.click();
                        setTimeout(() => URL.revokeObjectURL(url), 1000);
                      }}
                    >
                      Export draft
                    </button>
                    <button
                      className={button}
                      onClick={() => importInput.current?.click()}
                    >
                      Import draft
                    </button>
                    <input
                      hidden
                      ref={importInput}
                      type="file"
                      accept="application/json"
                      onChange={async (e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        try {
                          if (file.size > 12000000) throw Error();
                          const draft = parseCopy(
                            JSON.parse(await file.text()),
                          );
                          if (!draft) throw Error();
                          change(draft);
                          setMode("edit");
                        } catch {
                          setMessage(
                            "That backup is not a valid Victory page draft.",
                          );
                        }
                        e.target.value = "";
                      }}
                    />
                  </div>
                </details>
              </aside>
              <PageCanvas
                route={route}
                page={canvasPage}
                mode={mode}
                width={width}
                onTargets={onTargets}
                onSelect={onSelect}
                onWarnings={onWarnings}
              />
            </div>
          </fieldset>
        )}
      </div>
    </main>
  );
}
