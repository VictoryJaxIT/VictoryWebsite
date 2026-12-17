/**
 * @edit-guide
 * Local slideshow imagery, fixed service times, video destinations and featured content.
 * Keep times aligned with /start/ and /worship/. Streaming setup: ../streaming.md.
 */
export const heroConfig = {
  welcome: {
    image: "/assets/victory/7a60334e3bfb-PXL_20260904_194247530-scaled.jpg",
    link: "/start/#planYourVisit",
  },
  worship: {
    image:
      "/assets/victory/76e4e3178508-297780743_2218018161692521_8479771850967803450_n-1024x768.jpg",
    times: ["8:00am", "10:30am"],
    classes: "Bible Class & Sunday School at 9:15am",
    location: "4651 Kernan Blvd S · Jacksonville, FL",
    link: "/start/#planYourVisit",
  },
  online: {
    poster: "/assets/victory/f8c2154e3978-DSC_0367-scaled.jpg",
    playlistId: "PLWhbVdxtdjlJ_LuVDNlJVJKvp6P9cWEaH",
    channelUrl: "https://www.youtube.com/@victorylutheranjax/streams",
  },
  // FEATURED EVENT: update this selection when the church promotes another event.
  event: {
    title: "Holiday Worship 2026",
    eyebrow: "Featured event",
    description:
      "Christmas Eve 4pm & 7pm · Christmas Day 9:15am · New Year's Eve 5pm",
    image: "/assets/victory/a797efea251a-2.avif",
    imageAlt: "Christmas Eve worship at Victory Lutheran Church",
    showArtwork: false,
    background: "/assets/victory/a797efea251a-2.avif",
    link: "/holiday-worship-2026/",
    linkLabel: "Worship Details",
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
    link: "/preschool/vpk/",
    linkLabel: "Explore VPK",
  },
} as const;
