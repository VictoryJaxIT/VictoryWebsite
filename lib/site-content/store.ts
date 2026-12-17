/**
 * @edit-guide
 * Server-only reads and writes for staff-edited content (homepage slideshow, announcement).
 * Public pages read through a tagged cache; saving clears that tag so changes appear right away.
 * Falls back to the defaults in features/home/config/hero.ts and config/announcement.ts.
 */
import "server-only";
import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import { desc, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { defaultHeroContent } from "@/features/home/config/hero";
import { defaultAnnouncement } from "@/config/announcement";
import { normalizeContent } from "./normalize";
import type {
  ActivityItem,
  SiteContentKey,
  SiteContentMap,
} from "@/types/site-content";

export const SITE_CONTENT_TAG = "site-content";

const defaults: SiteContentMap = {
  hero: defaultHeroContent,
  announcement: defaultAnnouncement,
};

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("Database read timed out")), ms),
    ),
  ]);
}

async function readRow(key: SiteContentKey) {
  const rows = await getDb()
    .select()
    .from(schema.siteContent)
    .where(eq(schema.siteContent.key, key))
    .limit(1);
  return rows[0] ?? null;
}

// Errors are thrown (not cached) so a failed read is retried on the next request.
const readCached = unstable_cache(
  async (key: SiteContentKey) =>
    (await withTimeout(readRow(key), 4000))?.data ?? null,
  ["site-content-v1"],
  { tags: [SITE_CONTENT_TAG], revalidate: 300 },
);

/** Published content for public pages. Never throws. */
export async function getPublishedContent<K extends SiteContentKey>(
  key: K,
): Promise<SiteContentMap[K]> {
  try {
    return normalizeContent(key, await readCached(key), defaults[key]);
  } catch (error) {
    console.warn(`Using default ${key} content:`, (error as Error).message);
    return defaults[key];
  }
}

/** Latest content for the dashboard editor, uncached. */
export async function getEditableContent<K extends SiteContentKey>(key: K) {
  const row = await readRow(key);
  return {
    data: normalizeContent(key, row?.data, defaults[key]),
    updatedAt: row?.updatedAt ?? null,
    updatedBy: row?.updatedBy ?? null,
  };
}

export async function saveContent<K extends SiteContentKey>(
  key: K,
  data: SiteContentMap[K],
  actor: string,
) {
  const now = new Date();
  await getDb()
    .insert(schema.siteContent)
    .values({ key, data, updatedBy: actor, updatedAt: now })
    .onConflictDoUpdate({
      target: schema.siteContent.key,
      set: { data, updatedBy: actor, updatedAt: now },
    });
  refreshPublicPages();
}

/** Clears cached public pages so the next visitor sees the change. */
export function refreshPublicPages() {
  revalidateTag(SITE_CONTENT_TAG, { expire: 0 });
  revalidatePath("/", "layout");
}

export async function logActivity(actor: string, action: string) {
  try {
    await getDb().insert(schema.activityLog).values({ actor, action });
  } catch (error) {
    console.warn("Could not record activity:", (error as Error).message);
  }
}

export async function recentActivity(limit = 20): Promise<ActivityItem[]> {
  const rows = await getDb()
    .select()
    .from(schema.activityLog)
    .orderBy(desc(schema.activityLog.createdAt))
    .limit(limit);
  return rows.map((row) => ({
    id: row.id,
    actor: row.actor,
    action: row.action,
    createdAt: new Date(row.createdAt).toISOString(),
  }));
}
