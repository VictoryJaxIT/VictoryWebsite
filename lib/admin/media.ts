/**
 * @edit-guide
 * Server-only photo library: files in Netlify Blobs, details in Netlify Database.
 * Photos are served publicly by app/media/[...key]/route.ts. Usage checks read the saved slideshow.
 */
import "server-only";
import { getStore } from "@netlify/blobs";
import { desc, eq } from "drizzle-orm";
import { getDb, schema } from "@/db";
import { getEditableContent } from "@/lib/site-content/store";
import type { MediaItem } from "@/types/site-content";

export const MEDIA_STORE = "site-media";
export const MAX_UPLOAD_BYTES = 4_500_000;

export const mediaTypes: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  avif: "image/avif",
};

export function mediaStore() {
  return getStore(MEDIA_STORE);
}

export function mediaUrl(blobKey: string) {
  return `/media/${blobKey}`;
}

/** Identifies the image format from the file's first bytes rather than trusting the browser. */
export function detectImageType(bytes: Uint8Array): string | null {
  const ascii = (start: number, end: number) =>
    String.fromCharCode(...bytes.slice(start, end));
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpg";
  if (ascii(1, 4) === "PNG") return "png";
  if (ascii(0, 4) === "GIF8") return "gif";
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "webp";
  if (ascii(4, 8) === "ftyp" && /^avi[fs]$/.test(ascii(8, 12))) return "avif";
  return null;
}

function cleanFilename(name: string) {
  return (
    name
      .replace(/[^\w.\- ]+/g, "")
      .trim()
      .slice(0, 120) || "photo"
  );
}

async function usageMap() {
  const usage = new Map<string, string[]>();
  const { data } = await getEditableContent("hero");
  for (const slide of data.slides) {
    const label = `Homepage: ${slide.title || "untitled slide"}`;
    for (const src of [
      slide.image,
      slide.kind === "online" ? slide.poster : "",
      slide.kind === "promotion" ? slide.artwork : "",
    ]) {
      if (!src) continue;
      const list = usage.get(src) ?? [];
      if (!list.includes(label)) list.push(label);
      usage.set(src, list);
    }
  }
  return usage;
}

type MediaRow = typeof schema.media.$inferSelect;

function toItem(row: MediaRow, usage: Map<string, string[]>): MediaItem {
  const url = mediaUrl(row.blobKey);
  return {
    id: row.id,
    url,
    filename: row.filename,
    altText: row.altText,
    width: row.width,
    height: row.height,
    sizeBytes: row.sizeBytes,
    uploadedBy: row.uploadedBy,
    createdAt: new Date(row.createdAt).toISOString(),
    usedIn: usage.get(url) ?? [],
  };
}

export async function listMedia(): Promise<MediaItem[]> {
  const [rows, usage] = await Promise.all([
    getDb().select().from(schema.media).orderBy(desc(schema.media.createdAt)),
    usageMap(),
  ]);
  return rows.map((row) => toItem(row, usage));
}

export async function saveUpload(
  file: File,
  details: { altText: string; width: number | null; height: number | null },
  actor: string,
) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  const ext = detectImageType(bytes);
  if (!ext)
    throw new UploadError(
      "Only JPEG, PNG, WebP, GIF or AVIF photos can be uploaded.",
    );
  if (bytes.byteLength > MAX_UPLOAD_BYTES)
    throw new UploadError(
      "That photo is too large. Please use one under 4 MB.",
    );
  const blobKey = `${new Date().getFullYear()}/${crypto.randomUUID()}.${ext}`;
  await mediaStore().set(blobKey, bytes.buffer as ArrayBuffer);
  const [row] = await getDb()
    .insert(schema.media)
    .values({
      blobKey,
      filename: cleanFilename(file.name),
      altText: details.altText.trim().slice(0, 300),
      contentType: mediaTypes[ext],
      width: details.width,
      height: details.height,
      sizeBytes: bytes.byteLength,
      uploadedBy: actor,
    })
    .returning();
  return toItem(row, new Map());
}

export async function updateAltText(id: number, altText: string) {
  const [row] = await getDb()
    .update(schema.media)
    .set({ altText: altText.trim().slice(0, 300) })
    .where(eq(schema.media.id, id))
    .returning();
  return row ?? null;
}

export async function deleteMedia(id: number) {
  const db = getDb();
  const [row] = await db
    .select()
    .from(schema.media)
    .where(eq(schema.media.id, id));
  if (!row) return { status: "missing" as const };
  const usedIn = (await usageMap()).get(mediaUrl(row.blobKey)) ?? [];
  if (usedIn.length) return { status: "in-use" as const, usedIn, row };
  await db.delete(schema.media).where(eq(schema.media.id, id));
  // Deploy previews share production's photo files, so only production removes the file itself.
  if (deployContext() === "production") {
    await mediaStore().delete(row.blobKey);
  }
  return { status: "deleted" as const, row };
}

export class UploadError extends Error {}

function deployContext(): string | undefined {
  const runtime = globalThis as {
    Netlify?: { context?: { deploy?: { context?: string } } };
  };
  return runtime.Netlify?.context?.deploy?.context;
}
