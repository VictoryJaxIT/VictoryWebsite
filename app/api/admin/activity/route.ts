/**
 * @edit-guide
 * Dashboard API for the recent-changes list on /admin. Entries are written in lib/site-content/store.ts.
 */
import { requireStaff } from "@/lib/admin/auth";
import { recentActivity } from "@/lib/site-content/store";

export async function GET(request: Request) {
  const staff = await requireStaff(request);
  if (!staff.ok) return staff.response;
  return Response.json({ items: await recentActivity(25) });
}
