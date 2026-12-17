/**
 * @edit-guide
 * Staff-editable content contracts shared by the public site and the staff dashboard.
 * Validation lives in lib/site-content/normalize.ts; defaults live in features/home/config/hero.ts
 * and config/announcement.ts.
 */

/** Where a slide's background photo is anchored. "bottom" also zooms the photo slightly on phones. */
export type ImageFocus = "center" | "top" | "bottom";

interface SlideBase {
  id: string;
  enabled: boolean;
  title: string;
  /** Background photo path, e.g. /media/2026/abc.jpg or /assets/victory/photo.jpg. */
  image: string;
  imageFocus: ImageFocus;
}

export interface WelcomeSlide extends SlideBase {
  kind: "welcome";
  buttonLabel: string;
  link: string;
}

export interface WorshipSlide extends SlideBase {
  kind: "worship";
  eyebrow: string;
  times: string[];
  classes: string;
  location: string;
  buttonLabel: string;
  link: string;
}

export interface OnlineSlide extends SlideBase {
  kind: "online";
  eyebrow: string;
  schedule: string;
  playlistId: string;
  channelUrl: string;
  /** Thumbnail shown on the click-to-play video button. */
  poster: string;
}

export interface PromotionSlide extends SlideBase {
  kind: "promotion";
  eyebrow: string;
  description: string;
  detail: string;
  showArtwork: boolean;
  artwork: string;
  artworkAlt: string;
  link: string;
  linkLabel: string;
  secondaryLink: string;
  secondaryLabel: string;
}

export type HeroSlide =
  WelcomeSlide | WorshipSlide | OnlineSlide | PromotionSlide;

export interface HeroContent {
  intervalSeconds: number;
  slides: HeroSlide[];
}

export interface AnnouncementContent {
  enabled: boolean;
  text: string;
  linkLabel: string;
  href: string;
}

export interface SiteContentMap {
  hero: HeroContent;
  announcement: AnnouncementContent;
}

export type SiteContentKey = keyof SiteContentMap;

/** A photo in the staff library, as returned by the dashboard API. */
export interface MediaItem {
  id: number;
  url: string;
  filename: string;
  altText: string;
  width: number | null;
  height: number | null;
  sizeBytes: number;
  uploadedBy: string | null;
  createdAt: string;
  usedIn: string[];
}

export interface ActivityItem {
  id: number;
  actor: string;
  action: string;
  createdAt: string;
}
