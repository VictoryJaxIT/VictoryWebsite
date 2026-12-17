/**
 * @edit-guide
 * Staff accounts for the dashboard Team page (/admin/team): list, invite and remove Netlify
 * Identity users. Runs as a Netlify Function because Identity admin access is only available here.
 */
import type { Config } from "@netlify/functions";
import {
  admin,
  getIdentityConfig,
  getUser,
  type User,
} from "@netlify/identity";
import { getDb, schema } from "../../db/index";

function json(body: unknown, status = 200) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  try {
    return !!origin && new URL(origin).host === new URL(request.url).host;
  } catch {
    return false;
  }
}

function describe(user: User) {
  return {
    id: user.id,
    email: user.email ?? "",
    name: user.name ?? "",
    status: user.confirmedAt
      ? "active"
      : user.invitedAt
        ? "invited"
        : "pending",
    invitedAt: user.invitedAt ?? null,
    lastSignInAt: user.lastSignInAt ?? null,
  };
}

async function log(actor: string, action: string) {
  try {
    await getDb().insert(schema.activityLog).values({ actor, action });
  } catch (error) {
    console.warn("Could not record activity:", (error as Error).message);
  }
}

export default async function adminStaff(request: Request) {
  const user = await getUser();
  if (!user)
    return json(
      { error: "Your session has ended. Please sign in again." },
      401,
    );
  const actor = user.name || user.email || "Staff member";
  if (request.method !== "GET" && !sameOrigin(request)) {
    return json({ error: "Request blocked." }, 403);
  }

  try {
    if (request.method === "GET") {
      const users = await admin.listUsers({ perPage: 200 });
      return json({ currentUserId: user.id, items: users.map(describe) });
    }

    if (request.method === "POST") {
      const body = (await request.json().catch(() => null)) as {
        email?: unknown;
      } | null;
      const email =
        typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
        return json({ error: "Enter a valid email address." }, 400);
      }
      const config = getIdentityConfig();
      if (!config?.token)
        return json({ error: "Invites are unavailable right now." }, 503);
      const response = await fetch(`${config.url}/invite`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${config.token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email }),
      });
      if (!response.ok) {
        const detail = (await response.json().catch(() => ({}))) as {
          msg?: string;
        };
        const message =
          response.status === 422
            ? "That person already has an account or a pending invite."
            : detail.msg || "The invite could not be sent.";
        return json({ error: message }, response.status === 422 ? 409 : 502);
      }
      await log(actor, `Invited ${email} to the staff dashboard`);
      return json({ ok: true }, 201);
    }

    if (request.method === "DELETE") {
      const id = new URL(request.url).searchParams.get("id") ?? "";
      if (!id) return json({ error: "Choose a team member." }, 400);
      if (id === user.id)
        return json({ error: "You can’t remove your own account." }, 400);
      const target = await admin.getUser(id);
      await admin.deleteUser(id);
      await log(
        actor,
        `Removed ${target.email ?? "a team member"} from the staff dashboard`,
      );
      return json({ ok: true });
    }

    return json({ error: "Method not allowed" }, 405);
  } catch (error) {
    console.error("Staff management failed:", error);
    return json({ error: "Something went wrong. Please try again." }, 500);
  }
}

export const config: Config = {
  path: "/api/admin/staff",
};
