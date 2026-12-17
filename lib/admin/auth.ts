/**
 * @edit-guide
 * Server-only staff check for dashboard API routes. Every signed-in Netlify Identity user is staff
 * (registration is invite-only). Edit here to require a specific role in the future.
 */
import "server-only";
import { getUser, refreshSession, type User } from "@netlify/identity";

export type StaffCheck =
  { ok: true; user: User; actor: string } | { ok: false; response: Response };

export function jsonError(message: string, status: number) {
  return Response.json({ error: message }, { status });
}

/** Blocks cross-site form posts: changes must come from a page on this same site. */
function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function requireStaff(
  request: Request,
  { mutating = false } = {},
): Promise<StaffCheck> {
  if (mutating && !sameOrigin(request)) {
    return { ok: false, response: jsonError("Request blocked.", 403) };
  }
  try {
    await refreshSession();
  } catch {
    // A failed refresh just means the existing session is checked as-is.
  }
  const user = await getUser();
  if (!user) {
    return {
      ok: false,
      response: jsonError("Your session has ended. Please sign in again.", 401),
    };
  }
  return { ok: true, user, actor: user.name || user.email || "Staff member" };
}
