/**
 * @edit-guide
 * Homepage slideshow editor (/admin/homepage): reorder, show/hide, add and edit slides, then
 * publish. Per-slide fields live in components/SlideEditor; the public slideshow is
 * features/home/pages/HomePage/components/HeroSlideshow.
 */
"use client";

import { useState } from "react";
import { MAX_SLIDES } from "@/lib/site-content/normalize";
import type {
  HeroContent,
  HeroSlide,
  PromotionSlide,
} from "@/types/site-content";
import { PageHeader } from "../../components/PageHeader";
import { SaveBar } from "../../components/SaveBar";
import { Field } from "../../components/Field";
import { ui } from "../../lib/ui";
import { useContentEditor } from "../../lib/useContentEditor";
import { SlideEditor } from "./components/SlideEditor";

function newId() {
  return `promo-${Math.random().toString(36).slice(2, 8)}`;
}

function blankPromotion(): PromotionSlide {
  return {
    id: newId(),
    kind: "promotion",
    enabled: true,
    eyebrow: "Coming up",
    title: "New event",
    description: "",
    detail: "",
    image: "",
    imageFocus: "center",
    showArtwork: false,
    artwork: "",
    artworkAlt: "",
    link: "",
    linkLabel: "Learn more",
    secondaryLink: "",
    secondaryLabel: "",
  };
}

export function HomepageEditorPage() {
  const editor = useContentEditor("hero");
  const [expanded, setExpanded] = useState<string | null>(null);
  const hero = editor.draft;

  function update(next: Partial<HeroContent>) {
    if (hero) editor.setDraft({ ...hero, ...next });
  }
  function updateSlide(index: number, slide: HeroSlide) {
    if (!hero) return;
    update({
      slides: hero.slides.map((item, i) => (i === index ? slide : item)),
    });
  }
  function move(index: number, offset: number) {
    if (!hero) return;
    const slides = [...hero.slides];
    const [slide] = slides.splice(index, 1);
    slides.splice(index + offset, 0, slide);
    update({ slides });
  }
  function insertAfter(index: number, slide: HeroSlide) {
    if (!hero) return;
    const slides = [...hero.slides];
    slides.splice(index + 1, 0, slide);
    update({ slides });
    setExpanded(slide.id);
  }

  const liveCount = hero?.slides.filter((slide) => slide.enabled).length ?? 0;
  const atLimit = (hero?.slides.length ?? 0) >= MAX_SLIDES;

  return (
    <>
      <PageHeader
        title="Homepage slideshow"
        description="The large rotating banner at the top of the home page. Change photos and text, hide slides you don’t need right now, or add a slide to promote an event."
      />
      {editor.loadError && (
        <div className={ui.errorBox}>
          {editor.loadError}{" "}
          <button
            type="button"
            className={ui.ghost}
            onClick={() => void editor.reload()}
          >
            Try again
          </button>
        </div>
      )}
      {editor.justSaved && (
        <p className={ui.successBox + " tw:mb-5"} role="status">
          Published! The homepage now shows your changes. It can take a few
          moments to appear everywhere.
        </p>
      )}
      {!hero && !editor.loadError && (
        <p className="tw:text-[15px] tw:text-[#6f685c]">Loading slides…</p>
      )}

      {hero && (
        <>
          <div
            className={`${ui.card} tw:mb-5 tw:flex tw:flex-wrap tw:items-end tw:justify-between tw:gap-4 tw:p-4 tw:md:p-5`}
          >
            <p className="tw:text-[14px] tw:text-[#3f4a52]">
              <strong>{liveCount}</strong> of {hero.slides.length} slides
              showing. Visitors can also move between slides with the arrows and
              dots.
            </p>
            <Field label="Seconds per slide" className="tw:w-[150px]">
              {(id) => (
                <input
                  id={id}
                  type="number"
                  min={4}
                  max={30}
                  className={ui.input}
                  value={hero.intervalSeconds}
                  onChange={(event) =>
                    update({ intervalSeconds: Number(event.target.value) || 8 })
                  }
                />
              )}
            </Field>
          </div>

          <ol className="tw:m-0 tw:grid tw:list-none tw:gap-3 tw:p-0">
            {hero.slides.map((slide, index) => (
              <SlideEditor
                key={slide.id}
                slide={slide}
                index={index}
                count={hero.slides.length}
                expanded={expanded === slide.id}
                onToggleExpanded={() =>
                  setExpanded(expanded === slide.id ? null : slide.id)
                }
                onChange={(next) => updateSlide(index, next)}
                onMove={(offset) => move(index, offset)}
                onDuplicate={() => {
                  if (!atLimit)
                    insertAfter(index, {
                      ...slide,
                      id: newId(),
                      title: `${slide.title} (copy)`,
                    });
                }}
                onDelete={
                  slide.kind === "promotion"
                    ? () => {
                        if (
                          window.confirm(
                            `Delete the “${slide.title}” slide? You can hide it instead if you might need it again.`,
                          )
                        )
                          update({
                            slides: hero.slides.filter((_, i) => i !== index),
                          });
                      }
                    : undefined
                }
              />
            ))}
          </ol>

          <button
            type="button"
            className={`tw:mt-4 tw:w-full tw:rounded-2xl tw:border-2 tw:border-dashed tw:border-[#d0c7b7] tw:bg-transparent tw:px-4 tw:py-5 tw:text-[15px] tw:font-semibold tw:text-[#142f3f] tw:hover:border-[#142f3f] tw:hover:bg-white tw:disabled:cursor-not-allowed tw:disabled:opacity-50`}
            onClick={() =>
              insertAfter(hero.slides.length - 1, blankPromotion())
            }
            disabled={atLimit}
          >
            + Add a slide for an event or announcement
          </button>
          {atLimit && (
            <p className={ui.hint}>
              The slideshow can have up to {MAX_SLIDES} slides.
            </p>
          )}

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
