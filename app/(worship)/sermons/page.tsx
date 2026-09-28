/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/worship/pages/SermonsPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { SermonsPage as default } from "@/features/worship/pages/SermonsPage";

const page = getPublicPage("/sermons/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
