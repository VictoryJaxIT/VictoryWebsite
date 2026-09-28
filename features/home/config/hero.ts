/**
 * @edit-guide
 * Homepage slide copy, local imagery, service times and video destinations.
 * Keep times aligned with /start/ and /worship/. Streaming setup: ../streaming.md.
 */
export const heroConfig = {
  intervalMs: 8000,
  welcome: {
    title: "Welcome To Victory",
    image: "/assets/victory/7a60334e3bfb-PXL_20260904_194247530-scaled.jpg",
    link: "/start/#planYourVisit",
  },
  worship: {
    title: "Worship With us",
    image:
      "/assets/victory/76e4e3178508-297780743_2218018161692521_8479771850967803450_n-1024x768.jpg",
    times: ["8:00am", "10:30am"],
    classes: "Bible Class & Sunday School at 9:15am",
    location: "4651 Kernan Blvd S · Jacksonville, FL",
    link: "/start/#planYourVisit",
  },
  online: {
    title: "Worship Online",
    poster: "/assets/victory/f8c2154e3978-DSC_0367-scaled.jpg",
    playlistId: "PLWhbVdxtdjlJ_LuVDNlJVJKvp6P9cWEaH",
    channelUrl: "https://www.youtube.com/@victorylutheranjax/streams",
    schedule:
      "Join us live Sundays at 10:30am, or watch a recorded service anytime.",
  },
  // FEATURED EVENT: update this selection when the church promotes another event.
  event: {
    title: "Trunk or Treat",
    eyebrow: "Featured event",
    description: "Saturday, October 24 · 10am–1pm",
    image: "/assets/victory/c25ced3e7640-trunk_or_treat_2026-1024x538.png",
    imageAlt: "Victory Lutheran Church Trunk or Treat, October 24, 10am–1pm",
    background: "/assets/victory/81e3c0b74c93-DSC_0971-scaled-1-1024x683.jpeg",
    link: "/trunk-or-treat-2026/",
    linkLabel: "Event Details",
    secondaryLink: "/calendar/",
    secondaryLabel: "View Calendar",
  },
  preschool: {
    title: "VPK at Victory Preschool",
    eyebrow: "For four-year-olds",
    description: "Prepare for kindergarten in a caring Christian classroom.",
    image: "/assets/victory/vpk-garden.jpeg",
    imageAlt: "Victory Preschool children exploring a garden together",
    background: "/assets/victory/34a2118d8011-DSC_0159-2048x1365.jpg",
    showArtwork: false,
    link: "https://www.victorypreschool.org/4yearoldpreschool/",
    linkLabel: "Explore VPK",
  },
} as const;

export const slideTitles = [
  heroConfig.welcome.title,
  heroConfig.worship.title,
  heroConfig.online.title,
  heroConfig.event.title,
  heroConfig.preschool.title,
];
