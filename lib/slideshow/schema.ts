/** @edit-guide Validate slideshow defaults and browser-only pilot snapshots before rendering. */
import {
  focalPositions,
  slideIds,
  type Slide,
  type Slideshow,
} from "@/types/slideshow";

function record(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function text(
  value: unknown,
  limit: number,
  required = false,
): value is string {
  return (
    typeof value === "string" &&
    Array.from(value).length <= limit &&
    (!required || value.trim().length > 0) &&
    !/[<>]/.test(value)
  );
}

function integer(value: unknown, min: number, max: number): value is number {
  return (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= min &&
    value <= max
  );
}

function member<T extends string>(
  value: unknown,
  choices: readonly T[],
): value is T {
  return typeof value === "string" && choices.includes(value as T);
}

function httpsUrl(value: string) {
  if (!value.startsWith("https://")) return null;
  try {
    const url = new URL(value);
    return url.username || url.password || url.port ? null : url;
  } catch {
    return null;
  }
}

function validLink(value: unknown): value is string {
  if (!text(value, 500, true) || /[\s\\]/.test(value)) return false;
  if (value.startsWith("/")) return !value.startsWith("//");
  return httpsUrl(value) !== null;
}

function validImage(value: unknown): value is string | null {
  if (value === null) return true;
  return (
    typeof value === "string" &&
    value.length <= 1_000_100 &&
    /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value)
  );
}

function parseSlide(value: unknown): Slide | null {
  if (!record(value)) return null;
  const {
    id,
    heading,
    eyebrow,
    description,
    image,
    imageAlt,
    focal,
    buttonLabel,
    buttonHref,
    order,
    visible,
  } = value;
  if (
    !member(id, slideIds) ||
    !text(heading, 100, true) ||
    !text(eyebrow, 80) ||
    !text(description, 280) ||
    !validImage(image) ||
    !text(imageAlt, 180, image !== null) ||
    !member(focal, focalPositions) ||
    !text(buttonLabel, 80, true) ||
    !validLink(buttonHref) ||
    !integer(order, 1, slideIds.length) ||
    typeof visible !== "boolean"
  ) {
    return null;
  }
  return {
    id,
    heading,
    eyebrow,
    description,
    image,
    imageAlt,
    focal,
    buttonLabel,
    buttonHref,
    order,
    visible,
  };
}

export function parseSlideshow(value: unknown): Slideshow | null {
  if (
    !record(value) ||
    value.version !== 1 ||
    !integer(value.intervalMs, 3000, 30000) ||
    !Array.isArray(value.slides) ||
    value.slides.length !== slideIds.length
  )
    return null;
  const slides = value.slides
    .map(parseSlide)
    .filter((slide): slide is Slide => slide !== null);
  if (
    new Set(slides.map((slide) => slide.id)).size !== slideIds.length ||
    !slides.some((slide) => slide.visible)
  )
    return null;
  slides.sort(
    (a, b) =>
      a.order - b.order || slideIds.indexOf(a.id) - slideIds.indexOf(b.id),
  );
  return { version: 1, intervalMs: value.intervalMs, slides };
}
