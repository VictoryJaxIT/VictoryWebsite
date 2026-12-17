/**
 * @edit-guide
 * Browser helper for dashboard API calls. Retries once after refreshing an expired login and
 * tells AdminShell when the session has ended. Server routes live in app/api/admin/.
 */
import { refreshSession } from "@netlify/identity";

export const SIGNED_OUT_EVENT = "victory-admin:signed-out";

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public problems: string[] = [],
  ) {
    super(message);
  }
}

async function send(path: string, init: RequestInit = {}) {
  const headers = new Headers(init.headers);
  if (init.body && !(init.body instanceof FormData))
    headers.set("Content-Type", "application/json");
  return fetch(path, {
    ...init,
    headers,
    credentials: "same-origin",
    cache: "no-store",
  });
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  let response: Response;
  try {
    response = await send(path, init);
    if (response.status === 401) {
      await refreshSession().catch(() => null);
      response = await send(path, init);
    }
  } catch {
    throw new ApiError(
      "Couldn’t reach the website. Check your connection and try again.",
      0,
    );
  }
  const data = (await response.json().catch(() => ({}))) as {
    error?: string;
    problems?: string[];
  };
  if (!response.ok) {
    if (response.status === 401)
      window.dispatchEvent(new Event(SIGNED_OUT_EVENT));
    throw new ApiError(
      data.error || "Something went wrong. Please try again.",
      response.status,
      data.problems,
    );
  }
  return data as T;
}

export function errorMessage(error: unknown) {
  return error instanceof Error
    ? error.message
    : "Something went wrong. Please try again.";
}
