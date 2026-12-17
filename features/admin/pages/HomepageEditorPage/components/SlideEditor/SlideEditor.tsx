/**
 * @edit-guide
 * One slide's card in the homepage slideshow editor: summary row (preview, show/hide, reorder,
 * delete) and the fields for its kind. Field rules live in lib/site-content/normalize.ts.
 */
"use client";

import type {
  HeroSlide,
  ImageFocus,
  OnlineSlide,
  PromotionSlide,
  WelcomeSlide,
  WorshipSlide,
} from "@/types/site-content";
import { Field } from "../../../../components/Field";
import { ImageField } from "../../../../components/ImageField";
import { Toggle } from "../../../../components/Toggle";
import { ui } from "../../../../lib/ui";

type SlideFields = Partial<
  Omit<WelcomeSlide, "kind"> &
    Omit<WorshipSlide, "kind"> &
    Omit<OnlineSlide, "kind"> &
    Omit<PromotionSlide, "kind">
>;

const kindLabels: Record<HeroSlide["kind"], string> = {
  welcome: "Welcome slide",
  worship: "Service times slide",
  online: "Online worship slide",
  promotion: "Promotion slide",
};

const linkHint =
  "Start with / for a page on this site (like /calendar/), or https:// for another website.";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="tw:m-0 tw:min-w-0 tw:border-0 tw:border-t tw:border-solid tw:border-[#efe9df] tw:p-0 tw:pt-4">
      <legend className="tw:sr-only">{title}</legend>
      <p
        aria-hidden="true"
        className="tw:mb-3 tw:font-label tw:text-[11.5px] tw:font-semibold tw:tracking-[0.12em] tw:text-[#8a8275] tw:uppercase"
      >
        {title}
      </p>
      <div className="tw:grid tw:gap-4 tw:md:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export function SlideEditor({
  slide,
  index,
  count,
  expanded,
  onToggleExpanded,
  onChange,
  onMove,
  onDuplicate,
  onDelete,
}: {
  slide: HeroSlide;
  index: number;
  count: number;
  expanded: boolean;
  onToggleExpanded: () => void;
  onChange: (slide: HeroSlide) => void;
  onMove: (offset: number) => void;
  onDuplicate: () => void;
  onDelete?: () => void;
}) {
  // Fields shown below always belong to this slide's kind, so a partial update keeps it valid.
  function update(patch: SlideFields) {
    onChange({ ...slide, ...patch } as HeroSlide);
  }
  const panelId = `slide-panel-${slide.id}`;

  return (
    <li
      className={`${ui.card} tw:overflow-hidden ${slide.enabled ? "" : "tw:bg-[#faf8f4]"}`}
    >
      <div className="tw:flex tw:flex-wrap tw:items-center tw:gap-4 tw:p-3 tw:md:p-4">
        <button
          type="button"
          onClick={onToggleExpanded}
          aria-expanded={expanded}
          aria-controls={panelId}
          className="tw:flex tw:min-w-[260px] tw:flex-1 tw:items-center tw:gap-4 tw:border-0 tw:bg-transparent tw:p-0 tw:text-left"
        >
          <span
            className={`tw:relative tw:block tw:h-[68px] tw:w-[120px] tw:shrink-0 tw:overflow-hidden tw:rounded-lg tw:bg-[#142f3f] ${slide.enabled ? "" : "tw:opacity-45 tw:grayscale"}`}
          >
            {slide.image && (
              // eslint-disable-next-line @next/next/no-img-element -- editor preview
              <img
                src={slide.image}
                alt=""
                className="tw:absolute tw:inset-0 tw:size-full tw:object-cover"
              />
            )}
            <span className="tw:absolute tw:inset-0 tw:bg-black/35" />
            <span className="tw:absolute tw:inset-x-1.5 tw:bottom-1 tw:line-clamp-2 tw:font-heading tw:text-[11px] tw:leading-tight tw:font-semibold tw:text-white">
              {slide.title}
            </span>
          </span>
          <span className="tw:min-w-0">
            <span className="tw:block tw:font-label tw:text-[11px] tw:font-semibold tw:tracking-[0.12em] tw:text-[#8a8275] tw:uppercase">
              {index + 1}. {kindLabels[slide.kind]}
              {!slide.enabled && " · Hidden"}
            </span>
            <span className="tw:block tw:truncate tw:font-heading tw:text-[19px] tw:font-semibold tw:text-[#142f3f]">
              {slide.title || "Untitled slide"}
            </span>
            <span className="tw:text-[13px] tw:font-semibold tw:text-[#0366a5]">
              {expanded ? "Close editor ▲" : "Edit slide ▼"}
            </span>
          </span>
        </button>
        <div className="tw:flex tw:flex-wrap tw:items-center tw:gap-1">
          <Toggle
            checked={slide.enabled}
            onChange={(value) => update({ enabled: value })}
            label={slide.enabled ? "Showing" : "Hidden"}
          />
          <span
            className="tw:mx-1 tw:h-6 tw:w-px tw:bg-[#e4ded3]"
            aria-hidden="true"
          />
          <button
            type="button"
            className={ui.ghost}
            onClick={() => onMove(-1)}
            disabled={index === 0}
            aria-label={`Move “${slide.title}” earlier`}
          >
            ↑
          </button>
          <button
            type="button"
            className={ui.ghost}
            onClick={() => onMove(1)}
            disabled={index === count - 1}
            aria-label={`Move “${slide.title}” later`}
          >
            ↓
          </button>
          {slide.kind === "promotion" && (
            <button type="button" className={ui.ghost} onClick={onDuplicate}>
              Duplicate
            </button>
          )}
          {onDelete && (
            <button
              type="button"
              className={ui.ghost + " tw:text-[#a3281a]"}
              onClick={onDelete}
            >
              Delete
            </button>
          )}
        </div>
      </div>

      {expanded && (
        <div
          id={panelId}
          className="tw:grid tw:gap-6 tw:px-4 tw:pt-1 tw:pb-6 tw:md:px-6"
        >
          <Section title="Text">
            {"eyebrow" in slide && (
              <Field
                label="Small heading"
                hint="The short line above the title."
                value={slide.eyebrow}
                maxLength={80}
                onChange={(value) => update({ eyebrow: value })}
              />
            )}
            <Field
              label="Title"
              required
              value={slide.title}
              maxLength={120}
              onChange={(value) => update({ title: value })}
            />
            {slide.kind === "worship" && (
              <>
                <Field
                  label="Service times"
                  hint="Separate times with commas, e.g. 8:00am, 10:30am"
                  value={slide.times.join(", ")}
                  onChange={(value) =>
                    update({
                      times: value.split(",").map((time) => time.trimStart()),
                    })
                  }
                />
                <Field
                  label="Classes line"
                  value={slide.classes}
                  maxLength={200}
                  onChange={(value) => update({ classes: value })}
                />
                <Field
                  label="Address line"
                  value={slide.location}
                  maxLength={200}
                  onChange={(value) => update({ location: value })}
                />
              </>
            )}
            {slide.kind === "online" && (
              <Field
                label="Schedule text"
                multiline
                className="tw:md:col-span-2"
                value={slide.schedule}
                maxLength={300}
                onChange={(value) => update({ schedule: value })}
              />
            )}
            {slide.kind === "promotion" && (
              <>
                <Field
                  label="Date or short description"
                  hint="e.g. Saturday, October 24 · 10am–1pm"
                  value={slide.description}
                  maxLength={300}
                  onChange={(value) => update({ description: value })}
                />
                <Field
                  label="Extra detail (optional)"
                  value={slide.detail}
                  maxLength={300}
                  onChange={(value) => update({ detail: value })}
                />
              </>
            )}
          </Section>

          {(slide.kind === "welcome" || slide.kind === "worship") && (
            <Section title="Button">
              <Field
                label="Button label"
                value={slide.buttonLabel}
                maxLength={60}
                onChange={(value) => update({ buttonLabel: value })}
              />
              <Field
                label="Button link"
                hint={linkHint}
                value={slide.link}
                onChange={(value) => update({ link: value })}
              />
            </Section>
          )}
          {slide.kind === "promotion" && (
            <Section title="Buttons">
              <Field
                label="Main button label"
                hint="Leave empty for no button."
                value={slide.linkLabel}
                maxLength={60}
                onChange={(value) => update({ linkLabel: value })}
              />
              <Field
                label="Main button link"
                hint={linkHint}
                value={slide.link}
                onChange={(value) => update({ link: value })}
              />
              <Field
                label="Second link label (optional)"
                value={slide.secondaryLabel}
                maxLength={60}
                onChange={(value) => update({ secondaryLabel: value })}
              />
              <Field
                label="Second link"
                value={slide.secondaryLink}
                onChange={(value) => update({ secondaryLink: value })}
              />
            </Section>
          )}
          {slide.kind === "online" && (
            <Section title="Video">
              <Field
                label="YouTube playlist ID"
                hint="The part after “list=” in the playlist’s web address."
                value={slide.playlistId}
                onChange={(value) => update({ playlistId: value })}
              />
              <Field
                label="YouTube channel link"
                value={slide.channelUrl}
                onChange={(value) => update({ channelUrl: value })}
              />
            </Section>
          )}

          <Section title="Photos">
            <div className="tw:grid tw:gap-4">
              <ImageField
                label="Background photo"
                hint="Wide photos work best (landscape, at least 1600px across). Text sits on top, so busy areas are darkened."
                value={slide.image}
                onChange={(url) => update({ image: url })}
              />
              <Field
                label="Photo focus"
                hint="Which part of the photo stays visible when the screen crops it."
              >
                {(id) => (
                  <select
                    id={id}
                    className={ui.input + " tw:max-w-[260px]"}
                    value={slide.imageFocus}
                    onChange={(event) =>
                      update({ imageFocus: event.target.value as ImageFocus })
                    }
                  >
                    <option value="center">Center</option>
                    <option value="top">Top</option>
                    <option value="bottom">Bottom (zoomed on phones)</option>
                  </select>
                )}
              </Field>
            </div>
            {slide.kind === "online" && (
              <ImageField
                label="Video thumbnail"
                hint="Shown on the play button before the video starts."
                value={slide.poster}
                onChange={(url) => update({ poster: url })}
              />
            )}
            {slide.kind === "promotion" && (
              <div className="tw:grid tw:content-start tw:gap-4">
                <Toggle
                  checked={slide.showArtwork}
                  onChange={(value) => update({ showArtwork: value })}
                  label="Show artwork or a flyer beside the text"
                />
                {slide.showArtwork && (
                  <>
                    <ImageField
                      label="Artwork"
                      fit="tw:object-contain"
                      value={slide.artwork}
                      onChange={(url, alt) =>
                        onChange({
                          ...slide,
                          artwork: url,
                          artworkAlt: alt || slide.artworkAlt,
                        })
                      }
                    />
                    <Field
                      label="Artwork description"
                      required
                      hint="Describe what it shows, including any words on it, for visitors using screen readers."
                      multiline
                      value={slide.artworkAlt}
                      maxLength={300}
                      onChange={(value) => update({ artworkAlt: value })}
                    />
                  </>
                )}
              </div>
            )}
          </Section>
        </div>
      )}
    </li>
  );
}
