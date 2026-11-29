/** @edit-guide Worship page WorshipWatchSection. Edit copy and original provider links here; shared styling lives in components/content. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionGroup } from "@/components/content/ActionGroup";
export function WorshipWatchSection() {
  return (
    <SectionFrame id="worship-on-demand">
      <div className="tw:grid tw:items-center tw:gap-8 tw:lg:grid-cols-2 tw:lg:gap-12">
        <div>
          <SectionHeading
            id="worship-on-demand"
            eyebrow="Live Sundays at 10:30am"
            title="Worship with us this weekend!"
          >
            Join us online when you cannot be here in person. Watch our Sunday
            livestream on YouTube, or catch up with previous services in the
            worship playlist.
          </SectionHeading>
          <ActionGroup
            primary={{
              href: "https://www.youtube.com/@victorylutheranjax/streams",
              label: "Watch on YouTube",
            }}
          />
        </div>
        <div>
          <iframe
            src="https://www.youtube-nocookie.com/embed/videoseries?list=PLWhbVdxtdjlJ_LuVDNlJVJKvp6P9cWEaH"
            title="Victory Lutheran worship playlist"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            className="tw:block tw:aspect-video tw:w-full tw:rounded-[28px] tw:bg-victory-ink"
          />
          <p className="tw:mt-3 tw:mb-0 tw:text-sm tw:leading-relaxed">
            Full services, sermons, shorts, and more are available in our
            YouTube archive.
          </p>
        </div>
      </div>
    </SectionFrame>
  );
}
