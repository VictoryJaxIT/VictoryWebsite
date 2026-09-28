/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/connect-grow/pages/YouthGroupPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { YouthGroupPage as default } from "@/features/connect-grow/pages/YouthGroupPage";

const page = getPublicPage("/youth/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
