# Announcement banner

Staff turn the banner on and off, and change its text and link, from the dashboard at `/admin/announcement`. Changes appear on every page within moments, without a deployment.

`config/announcement.ts` holds the default used until the first save from the dashboard (or if the database can't be reached). The expired Trunk or Treat announcement is disabled by default. When disabled (or text is empty), the component renders nothing and leaves no blank strip.
