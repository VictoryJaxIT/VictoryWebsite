/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/connect-grow/pages/CategoryYouthGroupPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { CategoryYouthGroupPage as default } from "@/features/connect-grow/pages/CategoryYouthGroupPage";

const page = getPublicPage("/category/youth-group/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
