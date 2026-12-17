/**
 * @edit-guide
 * Dashboard API for editable site sections (homepage slideshow, announcement banner).
 * Validation lives in lib/site-content/normalize.ts; storage in lib/site-content/store.ts.
 */
import { jsonError, requireStaff } from "@/lib/admin/auth";
import {
  contentLabels,
  contentProblems,
  invalidLinks,
  normalizeContent,
} from "@/lib/site-content/normalize";
import {
  getEditableContent,
  logActivity,
  saveContent,
} from "@/lib/site-content/store";
import type { SiteContentKey } from "@/types/site-content";

type Context = { params: Promise<{ key: string }> };

function contentKey(key: string): SiteContentKey | null {
  return key === "hero" || key === "announcement" ? key : null;
}

export async function GET(request: Request, { params }: Context) {
  const staff = await requireStaff(request);
  if (!staff.ok) return staff.response;
  const key = contentKey((await params).key);
  if (!key) return jsonError("Unknown section.", 404);
  return Response.json(await getEditableContent(key));
}

export async function PUT(request: Request, { params }: Context) {
  const staff = await requireStaff(request, { mutating: true });
  if (!staff.ok) return staff.response;
  const key = contentKey((await params).key);
  if (!key) return jsonError("Unknown section.", 404);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return jsonError("The changes could not be read. Please try again.", 400);
  }
  const current = await getEditableContent(key);
  const data = normalizeContent(key, body, current.data);
  const problems = [...invalidLinks(body), ...contentProblems(key, data)];
  if (problems.length)
    return Response.json({ error: problems[0], problems }, { status: 422 });

  await saveContent(key, data, staff.actor);
  await logActivity(staff.actor, `Updated the ${contentLabels[key]}`);
  return Response.json(await getEditableContent(key));
}
