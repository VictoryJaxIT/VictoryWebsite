/**
 * @edit-guide
 * Dashboard API for the photo library: list and upload. Storage rules live in lib/admin/media.ts.
 */
import { jsonError, requireStaff } from "@/lib/admin/auth";
import { listMedia, saveUpload, UploadError } from "@/lib/admin/media";
import { logActivity } from "@/lib/site-content/store";

export async function GET(request: Request) {
  const staff = await requireStaff(request);
  if (!staff.ok) return staff.response;
  return Response.json({ items: await listMedia() });
}

function dimension(value: FormDataEntryValue | null) {
  const number = Number(value);
  return Number.isInteger(number) && number > 0 && number < 20000
    ? number
    : null;
}

export async function POST(request: Request) {
  const staff = await requireStaff(request, { mutating: true });
  if (!staff.ok) return staff.response;

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return jsonError(
      "That upload could not be read. Please try a smaller photo.",
      400,
    );
  }
  const file = form.get("file");
  if (!(file instanceof File) || !file.size)
    return jsonError("Choose a photo to upload.", 400);

  try {
    const item = await saveUpload(
      file,
      {
        altText: String(form.get("altText") ?? ""),
        width: dimension(form.get("width")),
        height: dimension(form.get("height")),
      },
      staff.actor,
    );
    await logActivity(staff.actor, `Uploaded the photo “${item.filename}”`);
    return Response.json({ item }, { status: 201 });
  } catch (error) {
    if (error instanceof UploadError) return jsonError(error.message, 400);
    throw error;
  }
}
