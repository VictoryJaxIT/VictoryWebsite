/**
 * @edit-guide
 * Dashboard API for a single library photo: update its description or delete it.
 * Photos used on the homepage cannot be deleted; see lib/admin/media.ts.
 */
import { jsonError, requireStaff } from "@/lib/admin/auth";
import { deleteMedia, updateAltText } from "@/lib/admin/media";
import { logActivity } from "@/lib/site-content/store";

type Context = { params: Promise<{ id: string }> };

async function mediaId(params: Context["params"]) {
  const id = Number((await params).id);
  return Number.isInteger(id) && id > 0 ? id : null;
}

export async function PATCH(request: Request, { params }: Context) {
  const staff = await requireStaff(request, { mutating: true });
  if (!staff.ok) return staff.response;
  const id = await mediaId(params);
  if (!id) return jsonError("Photo not found.", 404);
  const body = (await request.json().catch(() => null)) as {
    altText?: unknown;
  } | null;
  if (typeof body?.altText !== "string")
    return jsonError("Add a description.", 400);
  const row = await updateAltText(id, body.altText);
  if (!row) return jsonError("Photo not found.", 404);
  await logActivity(
    staff.actor,
    `Updated the description of “${row.filename}”`,
  );
  return Response.json({ ok: true });
}

export async function DELETE(request: Request, { params }: Context) {
  const staff = await requireStaff(request, { mutating: true });
  if (!staff.ok) return staff.response;
  const id = await mediaId(params);
  if (!id) return jsonError("Photo not found.", 404);
  const result = await deleteMedia(id);
  if (result.status === "missing") return jsonError("Photo not found.", 404);
  if (result.status === "in-use") {
    return jsonError(
      `This photo is still used on the site (${result.usedIn.join(", ")}). Replace it there first.`,
      409,
    );
  }
  await logActivity(staff.actor, `Deleted the photo “${result.row.filename}”`);
  return Response.json({ ok: true });
}
