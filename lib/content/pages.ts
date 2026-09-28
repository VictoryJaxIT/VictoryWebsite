/**
 * @edit-guide
 * Server-only snapshot access. Edit lookup/storage behavior here; content types live in types/content.ts and page composition lives in features/.
 */
import "server-only";
import snapshot from "@/content/generated/pages.json";
import type { PublicPage } from "@/types/content";

export const publicPages = snapshot as PublicPage[];

export function getPublicPage(route: string): PublicPage | undefined {
  const normalized = route.replace(/\/?$/, "/");
  return publicPages.find((page) => page.route === normalized);
}
