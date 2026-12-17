/**
 * @edit-guide
 * Default homepage slideshow. Staff change the live slideshow from the dashboard at /admin/homepage;
 * these values are only used until the first save there (or if the database is unreachable).
 * Keep times aligned with /start/ and /worship/. Streaming setup: ../streaming.md.
 */
import type { HeroContent } from "@/types/site-content";

export const defaultHeroContent: HeroContent = {
  intervalSeconds: 8,
  slides: [
    {
      id: "welcome",
      kind: "welcome",
      enabled: true,
      title: "Welcome To Victory",
      image: "/assets/victory/7a60334e3bfb-PXL_20260904_194247530-scaled.jpg",
      imageFocus: "center",
      buttonLabel: "Plan Your Visit",
      link: "/start/#planYourVisit",
    },
    {
      id: "worship",
      kind: "worship",
      enabled: true,
      eyebrow: "Sundays at Victory",
      title: "Worship With us",
      image:
        "/assets/victory/76e4e3178508-297780743_2218018161692521_8479771850967803450_n-1024x768.jpg",
      imageFocus: "center",
      times: ["8:00am", "10:30am"],
      classes: "Bible Class & Sunday School at 9:15am",
      location: "4651 Kernan Blvd S · Jacksonville, FL",
      buttonLabel: "Plan your visit",
      link: "/start/#planYourVisit",
    },
    {
      id: "online",
      kind: "online",
      enabled: true,
      eyebrow: "Wherever you are",
      title: "Worship Online",
      image: "/assets/victory/f8c2154e3978-DSC_0367-scaled.jpg",
      imageFocus: "center",
      poster: "/assets/victory/f8c2154e3978-DSC_0367-scaled.jpg",
      playlistId: "PLWhbVdxtdjlJ_LuVDNlJVJKvp6P9cWEaH",
      channelUrl: "https://www.youtube.com/@victorylutheranjax/streams",
      schedule:
        "Join us live Sundays at 10:30am, or watch a recorded service anytime.",
    },
    {
      id: "event",
      kind: "promotion",
      enabled: true,
      title: "Trunk or Treat",
      eyebrow: "Featured event",
      description: "Saturday, October 24 · 10am–1pm",
      detail: "",
      image: "/assets/victory/81e3c0b74c93-DSC_0971-scaled-1-1024x683.jpeg",
      imageFocus: "center",
      showArtwork: true,
      artwork: "/assets/victory/c25ced3e7640-trunk_or_treat_2026-1024x538.png",
      artworkAlt:
        "Victory Lutheran Church Trunk or Treat, October 24, 10am–1pm",
      link: "/trunk-or-treat-2026/",
      linkLabel: "Event Details",
      secondaryLink: "/calendar/",
      secondaryLabel: "View Calendar",
    },
    {
      id: "preschool",
      kind: "promotion",
      enabled: true,
      title: "VPK at Victory Preschool",
      eyebrow: "For four-year-olds",
      description: "Prepare for kindergarten in a caring Christian classroom.",
      detail: "",
      image: "/assets/victory/34a2118d8011-DSC_0159-2048x1365.jpg",
      imageFocus: "bottom",
      showArtwork: false,
      artwork: "/assets/victory/vpk-garden.jpeg",
      artworkAlt: "Victory Preschool children exploring a garden together",
      link: "https://www.victorypreschool.org/4yearoldpreschool/",
      linkLabel: "Explore VPK",
      secondaryLink: "",
      secondaryLabel: "",
    },
  ],
};
