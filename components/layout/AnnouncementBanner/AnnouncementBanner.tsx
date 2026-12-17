/** @edit-guide Optional site-wide announcement. Staff edit it at /admin/announcement (defaults: config/announcement.ts); hidden banners reserve no space. */
import { getPublishedContent } from "@/lib/site-content/store";
import { SiteLink } from "@/components/navigation/SiteLink";
export async function AnnouncementBanner() {
  const announcement = await getPublishedContent("announcement");
  if (!announcement.enabled || !announcement.text.trim()) return null;
  return (
    <aside className="announcement" aria-label="Church announcement">
      {announcement.text}{" "}
      {announcement.href && announcement.linkLabel && (
        <SiteLink href={announcement.href}>
          {announcement.linkLabel} <span aria-hidden="true">&rarr;</span>
        </SiteLink>
      )}
    </aside>
  );
}
