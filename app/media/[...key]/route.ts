/**
 * @edit-guide
 * Public delivery of staff-uploaded photos from Netlify Blobs. File names are unique and never
 * reused, so responses are cached for a year. Uploads are handled in lib/admin/media.ts.
 */
import { mediaStore, mediaTypes } from "@/lib/admin/media";

type Context = { params: Promise<{ key: string[] }> };

export async function GET(_request: Request, { params }: Context) {
  const key = (await params).key.join("/");
  const ext = key.split(".").pop() ?? "";
  if (!/^\d{4}\/[\w-]+\.\w+$/.test(key) || !mediaTypes[ext]) {
    return new Response("Not found", { status: 404 });
  }
  const file = await mediaStore().get(key, { type: "arrayBuffer" });
  if (!file) return new Response("Not found", { status: 404 });
  const cache = "public, max-age=31536000, immutable";
  return new Response(file, {
    headers: {
      "Content-Type": mediaTypes[ext],
      "Cache-Control": cache,
      "Netlify-CDN-Cache-Control": cache,
      "X-Content-Type-Options": "nosniff",
    },
  });
}
