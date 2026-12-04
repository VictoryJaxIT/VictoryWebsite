/** @edit-guide Optional site-wide announcement. Edit config/announcement.ts; hidden banners reserve no space. */
import { announcement } from "@/config/announcement";
import { SiteLink } from "@/components/navigation/SiteLink";
export function AnnouncementBanner() {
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
