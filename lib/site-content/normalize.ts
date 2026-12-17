/**
 * @edit-guide
 * Validation for staff-edited content. Used by the dashboard API before saving and by the public
 * site when reading, so a bad or partial record never breaks a page. Safe to import in the browser.
 * Contracts live in types/site-content.ts.
 */
import type {
  AnnouncementContent,
  HeroContent,
  HeroSlide,
  ImageFocus,
  SiteContentKey,
  SiteContentMap,
} from "@/types/site-content";

export const MAX_SLIDES = 12;

type Raw = Record<string, unknown>;

function isRecord(value: unknown): value is Raw {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function str(value: unknown, fallback = "", max = 300): string {
  if (typeof value !== "string") return fallback;
  return value.trim().slice(0, max);
}

function bool(value: unknown, fallback: boolean): boolean {
  return typeof value === "boolean" ? value : fallback;
}

/** Site paths (/start/), web links (https://…), email and phone links. Anything else is dropped. */
export function safeLink(value: unknown, fallback = ""): string {
  const link = str(value, "", 500);
  if (!link) return fallback;
  if (/^\/(?!\/)/.test(link) || /^#[\w-]+$/.test(link)) return link;
  if (/^(https?:\/\/|mailto:|tel:)[^\s<>"]+$/i.test(link)) return link;
  return fallback;
}

/** Only photos hosted by this site are allowed: staff uploads (/media/…) and original site photos (/assets/…). */
export function safeImage(value: unknown, fallback = ""): string {
  const src = str(value, "", 500);
  if (/^\/(media|assets)\/[\w\-./%]+$/.test(src) && !src.includes("..")) {
    return src;
  }
  return fallback;
}

function focus(value: unknown, fallback: ImageFocus): ImageFocus {
  return value === "top" || value === "bottom" || value === "center"
    ? value
    : fallback;
}

function slideId(value: unknown, index: number): string {
  const id = str(value, "", 40).replace(/[^\w-]/g, "");
  return id || `slide-${index + 1}`;
}

function normalizeSlide(input: unknown, index: number): HeroSlide | null {
  if (!isRecord(input)) return null;
  const base = {
    id: slideId(input.id, index),
    enabled: bool(input.enabled, true),
    title: str(input.title, "", 120),
    image: safeImage(input.image),
    imageFocus: focus(input.imageFocus, "center"),
  };
  switch (input.kind) {
    case "welcome":
      return {
        ...base,
        kind: "welcome",
        buttonLabel: str(input.buttonLabel, "", 60),
        link: safeLink(input.link),
      };
    case "worship":
      return {
        ...base,
        kind: "worship",
        eyebrow: str(input.eyebrow, "", 80),
        times: (Array.isArray(input.times) ? input.times : [])
          .map((time) => str(time, "", 40))
          .filter(Boolean)
          .slice(0, 6),
        classes: str(input.classes, "", 200),
        location: str(input.location, "", 200),
        buttonLabel: str(input.buttonLabel, "", 60),
        link: safeLink(input.link),
      };
    case "online":
      return {
        ...base,
        kind: "online",
        eyebrow: str(input.eyebrow, "", 80),
        schedule: str(input.schedule, "", 300),
        playlistId: str(input.playlistId, "", 80).replace(/[^\w-]/g, ""),
        channelUrl: safeLink(input.channelUrl),
        poster: safeImage(input.poster, base.image),
      };
    case "promotion":
      return {
        ...base,
        kind: "promotion",
        eyebrow: str(input.eyebrow, "", 80),
        description: str(input.description, "", 300),
        detail: str(input.detail, "", 300),
        showArtwork: bool(input.showArtwork, false),
        artwork: safeImage(input.artwork),
        artworkAlt: str(input.artworkAlt, "", 300),
        link: safeLink(input.link),
        linkLabel: str(input.linkLabel, "", 60),
        secondaryLink: safeLink(input.secondaryLink),
        secondaryLabel: str(input.secondaryLabel, "", 60),
      };
    default:
      return null;
  }
}

export function normalizeHero(
  input: unknown,
  fallback: HeroContent,
): HeroContent {
  if (!isRecord(input) || !Array.isArray(input.slides)) return fallback;
  const seen = new Set<string>();
  const slides = input.slides
    .slice(0, MAX_SLIDES)
    .map(normalizeSlide)
    .filter((slide): slide is HeroSlide => slide !== null)
    .map((slide, index) => {
      if (seen.has(slide.id)) slide = { ...slide, id: `${slide.id}-${index}` };
      seen.add(slide.id);
      return slide;
    });
  if (!slides.length) return fallback;
  const seconds = Number(input.intervalSeconds);
  return {
    intervalSeconds: Number.isFinite(seconds)
      ? Math.min(30, Math.max(4, Math.round(seconds)))
      : fallback.intervalSeconds,
    slides,
  };
}

export function normalizeAnnouncement(
  input: unknown,
  fallback: AnnouncementContent,
): AnnouncementContent {
  if (!isRecord(input)) return fallback;
  return {
    enabled: bool(input.enabled, false),
    text: str(input.text, "", 200),
    linkLabel: str(input.linkLabel, "", 60),
    href: safeLink(input.href),
  };
}

/** Problems a staff member must fix before saving. Empty when the content can be published. */
export function heroProblems(hero: HeroContent): string[] {
  const problems: string[] = [];
  const enabled = hero.slides.filter((slide) => slide.enabled);
  if (!enabled.length) problems.push("Turn on at least one slide.");
  hero.slides.forEach((slide, index) => {
    if (!slide.enabled) return;
    const name = slide.title || `Slide ${index + 1}`;
    if (!slide.title) problems.push(`Slide ${index + 1} needs a title.`);
    if (!slide.image) problems.push(`“${name}” needs a background photo.`);
    if (slide.kind === "promotion") {
      if (slide.linkLabel && !slide.link)
        problems.push(`“${name}” has a button label but no button link.`);
      if (slide.showArtwork && !slide.artwork)
        problems.push(`“${name}” is set to show artwork but none is chosen.`);
      if (slide.showArtwork && slide.artwork && !slide.artworkAlt)
        problems.push(
          `“${name}” needs a description of its artwork for screen readers.`,
        );
    }
    if (slide.kind === "online" && !slide.playlistId)
      problems.push(`“${name}” needs a YouTube playlist ID.`);
  });
  return problems;
}

export function announcementProblems(value: AnnouncementContent): string[] {
  const problems: string[] = [];
  if (value.enabled && !value.text) problems.push("Add the announcement text.");
  if (value.linkLabel && !value.href)
    problems.push("Add a valid link for the announcement button.");
  return problems;
}

export const contentLabels: Record<SiteContentKey, string> = {
  hero: "homepage slideshow",
  announcement: "announcement banner",
};

export function normalizeContent<K extends SiteContentKey>(
  key: K,
  input: unknown,
  fallback: SiteContentMap[K],
): SiteContentMap[K] {
  return (
    key === "hero"
      ? normalizeHero(input, fallback as HeroContent)
      : normalizeAnnouncement(input, fallback as AnnouncementContent)
  ) as SiteContentMap[K];
}

export function contentProblems<K extends SiteContentKey>(
  key: K,
  value: SiteContentMap[K],
): string[] {
  return key === "hero"
    ? heroProblems(value as HeroContent)
    : announcementProblems(value as AnnouncementContent);
}

/** Every site photo path referenced by a piece of content; used to stop staff deleting photos in use. */
export function imagesIn(value: unknown): string[] {
  if (!isRecord(value)) return [];
  const found: string[] = [];
  const slides = Array.isArray(value.slides) ? value.slides : [];
  for (const slide of slides) {
    if (!isRecord(slide)) continue;
    for (const field of ["image", "poster", "artwork"]) {
      const src = slide[field];
      if (typeof src === "string" && src) found.push(src);
    }
  }
  return found;
}

const linkFields: Record<string, string> = {
  link: "button link",
  secondaryLink: "second link",
  channelUrl: "YouTube channel link",
  href: "link",
};

/**
 * Links typed by staff that would be dropped on save. Checked on the raw input (before
 * normalizing) so a typo is reported instead of silently removed.
 */
export function invalidLinks(raw: unknown): string[] {
  if (!isRecord(raw)) return [];
  const problems: string[] = [];
  const check = (record: Raw, name: string) => {
    for (const [field, label] of Object.entries(linkFields)) {
      const value = record[field];
      if (typeof value === "string" && value.trim() && !safeLink(value)) {
        problems.push(
          `${name}: the ${label} “${value.trim().slice(0, 60)}” isn’t valid. Start with / for a page on this site, or https:// for another website.`,
        );
      }
    }
  };
  if (Array.isArray(raw.slides)) {
    raw.slides.forEach((slide, index) => {
      if (isRecord(slide))
        check(slide, `“${str(slide.title) || `Slide ${index + 1}`}”`);
    });
  } else {
    check(raw, "Announcement");
  }
  return problems;
}
