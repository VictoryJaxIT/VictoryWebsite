/**
 * @edit-guide
 * Default announcement banner. Staff turn the live banner on and off from the dashboard at
 * /admin/announcement; these values are only used until the first save there.
 */
import type { AnnouncementContent } from "@/types/site-content";

export const defaultAnnouncement: AnnouncementContent = {
  enabled: false,
  text: "Victory's Trunk or Treat is October 24!",
  linkLabel: "See Details",
  href: "/trunk-or-treat-2026/",
};

// Backward-compatible alias for public components that still import the config directly.
export const announcement = defaultAnnouncement;
