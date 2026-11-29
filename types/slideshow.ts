/** @edit-guide Slideshow contract shared by the CMS validator and React components. */
export const slideIds = [
  "welcome",
  "worship",
  "online",
  "event",
  "preschool",
] as const;
export const focalPositions = [
  "default",
  "top",
  "center",
  "bottom",
  "left",
  "right",
] as const;

export type Slide = {
  id: (typeof slideIds)[number];
  heading: string;
  eyebrow: string;
  description: string;
  image: string | null;
  imageAlt: string;
  focal: (typeof focalPositions)[number];
  buttonLabel: string;
  buttonHref: string;
  order: number;
  visible: boolean;
};

export type Slideshow = {
  version: 1;
  intervalMs: number;
  slides: Slide[];
};
