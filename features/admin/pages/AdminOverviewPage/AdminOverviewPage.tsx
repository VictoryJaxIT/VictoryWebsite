/**
 * @edit-guide
 * Staff dashboard home (/admin): status of each editable section, shortcuts and recent changes.
 */
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type {
  ActivityItem,
  AnnouncementContent,
  HeroContent,
  MediaItem,
} from "@/types/site-content";
import { api, errorMessage } from "../../lib/api";
import { timeAgo } from "../../lib/format";
import { displayName, useAdminUser } from "../../lib/session";
import { ui } from "../../lib/ui";
import { PageHeader } from "../../components/PageHeader";

type Section<T> = {
  data: T;
  updatedAt: string | null;
  updatedBy: string | null;
};

function greeting() {
  const hour = new Date().getHours();
  return hour < 12
    ? "Good morning"
    : hour < 17
      ? "Good afternoon"
      : "Good evening";
}

export function AdminOverviewPage() {
  const user = useAdminUser();
  const [hero, setHero] = useState<Section<HeroContent> | null>(null);
  const [announcement, setAnnouncement] =
    useState<Section<AnnouncementContent> | null>(null);
  const [photos, setPhotos] = useState<MediaItem[] | null>(null);
  const [activity, setActivity] = useState<ActivityItem[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([
      api<Section<HeroContent>>("/api/admin/content/hero").then(setHero),
      api<Section<AnnouncementContent>>("/api/admin/content/announcement").then(
        setAnnouncement,
      ),
      api<{ items: MediaItem[] }>("/api/admin/media").then((result) =>
        setPhotos(result.items),
      ),
      api<{ items: ActivityItem[] }>("/api/admin/activity").then((result) =>
        setActivity(result.items),
      ),
    ]).catch((caught) => setError(errorMessage(caught)));
  }, []);

  const liveSlides = hero?.data.slides.filter((slide) => slide.enabled) ?? [];
  const cards = [
    {
      href: "/admin/homepage",
      title: "Homepage slideshow",
      status: hero
        ? `${liveSlides.length} slide${liveSlides.length === 1 ? "" : "s"} showing`
        : "…",
      detail: hero?.updatedAt
        ? `Updated ${timeAgo(hero.updatedAt)}${hero.updatedBy ? ` by ${hero.updatedBy}` : ""}`
        : "Original website slides",
      action: "Edit slides",
      image: liveSlides[0]?.image,
    },
    {
      href: "/admin/announcement",
      title: "Announcement banner",
      status: announcement
        ? announcement.data.enabled
          ? "Showing on every page"
          : "Turned off"
        : "…",
      detail: announcement?.data.enabled
        ? `“${announcement.data.text}”`
        : "Use it for closures, events and urgent news.",
      action: announcement?.data.enabled ? "Edit banner" : "Turn on",
    },
    {
      href: "/admin/photos",
      title: "Photo library",
      status: photos
        ? `${photos.length} photo${photos.length === 1 ? "" : "s"}`
        : "…",
      detail:
        "Upload photos once and use them anywhere you can choose a photo.",
      action: "Manage photos",
      image: photos?.[0]?.url,
    },
  ];

  return (
    <>
      <PageHeader
        title={`${greeting()}, ${displayName(user)}`}
        description="Everything you change here appears on the live website as soon as you publish — no developer needed."
      />
      {error && <p className={ui.errorBox + " tw:mb-6"}>{error}</p>}
      <div className="tw:grid tw:gap-4 tw:md:grid-cols-3">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className={`${ui.card} tw:group tw:flex tw:flex-col tw:overflow-hidden tw:no-underline tw:hover:border-[#142f3f]`}
          >
            <div className="tw:relative tw:h-[120px] tw:bg-[#142f3f] tw:bg-[linear-gradient(135deg,#142f3f,#0366a5)]">
              {card.image && (
                // eslint-disable-next-line @next/next/no-img-element -- dashboard preview
                <img
                  src={card.image}
                  alt=""
                  className="tw:absolute tw:inset-0 tw:size-full tw:object-cover tw:opacity-80"
                />
              )}
            </div>
            <div className="tw:flex tw:flex-1 tw:flex-col tw:p-5">
              <h2 className={ui.sectionTitle}>{card.title}</h2>
              <p className="tw:mt-1 tw:text-[14px] tw:font-semibold tw:text-[#2f7d4a]">
                {card.status}
              </p>
              <p className="tw:mt-2 tw:line-clamp-2 tw:text-[13.5px] tw:leading-snug tw:text-[#6f685c]">
                {card.detail}
              </p>
              <span className="tw:mt-auto tw:pt-4 tw:text-[14px] tw:font-semibold tw:text-[#0366a5] tw:group-hover:underline">
                {card.action} →
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className="tw:mt-8 tw:grid tw:gap-4 tw:lg:grid-cols-[1.4fr_1fr]">
        <section
          className={ui.card + " tw:p-5 tw:md:p-6"}
          aria-labelledby="recent-changes"
        >
          <h2 id="recent-changes" className={ui.sectionTitle}>
            Recent changes
          </h2>
          {activity === null ? (
            <p className="tw:mt-3 tw:text-[14px] tw:text-[#6f685c]">Loading…</p>
          ) : activity.length === 0 ? (
            <p className="tw:mt-3 tw:text-[14px] tw:text-[#6f685c]">
              No changes yet. Updates made by your team will be listed here.
            </p>
          ) : (
            <ul className="tw:m-0 tw:mt-3 tw:list-none tw:p-0">
              {activity.map((item) => (
                <li
                  key={item.id}
                  className="tw:flex tw:justify-between tw:gap-4 tw:border-0 tw:border-b tw:border-solid tw:border-[#efe9df] tw:py-2.5 tw:text-[14px] tw:last:border-b-0"
                >
                  <span>
                    <strong className="tw:font-semibold">{item.actor}</strong>{" "}
                    {item.action.charAt(0).toLowerCase() + item.action.slice(1)}
                  </span>
                  <span
                    className="tw:shrink-0 tw:text-[12.5px] tw:text-[#8a8275]"
                    title={new Date(item.createdAt).toLocaleString()}
                  >
                    {timeAgo(item.createdAt)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
        <section
          className={ui.card + " tw:p-5 tw:md:p-6"}
          aria-labelledby="tips"
        >
          <h2 id="tips" className={ui.sectionTitle}>
            Good to know
          </h2>
          <ul className="tw:m-0 tw:mt-3 tw:grid tw:gap-3 tw:pl-5 tw:text-[14px] tw:leading-relaxed tw:text-[#3f4a52]">
            <li>
              Photos are resized automatically when you upload them, so phone
              photos are fine.
            </li>
            <li>
              Describe each photo in a few words. Screen readers read the
              description aloud to visitors who can’t see it.
            </li>
            <li>
              Hide a slide instead of deleting it if you might use it again —
              like a yearly event.
            </li>
            <li>
              Need another person to help? Invite them from the{" "}
              <Link href="/admin/team">Team</Link> page.
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}
