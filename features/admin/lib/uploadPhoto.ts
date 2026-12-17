/**
 * @edit-guide
 * Resize a photo in the browser and add it to the library. Used by the photo library and the
 * photo picker; the server side is app/api/admin/media/route.ts.
 */
import type { MediaItem } from "@/types/site-content";
import { api } from "./api";
import { prepareImage } from "./prepareImage";

export async function uploadPhoto(
  file: File,
  altText = "",
): Promise<MediaItem> {
  const prepared = await prepareImage(file);
  const form = new FormData();
  form.set("file", prepared.file);
  form.set("altText", altText);
  form.set("width", String(prepared.width));
  form.set("height", String(prepared.height));
  const { item } = await api<{ item: MediaItem }>("/api/admin/media", {
    method: "POST",
    body: form,
  });
  return item;
}

export const acceptedPhotoTypes =
  "image/jpeg,image/png,image/webp,image/gif,image/avif,image/heic,image/heif";
