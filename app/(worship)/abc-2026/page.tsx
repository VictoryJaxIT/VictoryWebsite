/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/worship/pages/Abc2026Page/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { Abc2026Page as default } from "@/features/worship/pages/Abc2026Page";

const page = getPublicPage("/abc-2026/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
