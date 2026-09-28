/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/home/pages/HomePage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { HomePage as default } from "@/features/home/pages/HomePage";

const page = getPublicPage("/")!;
export const metadata: Metadata = {
  title: "Home - Victory Lutheran Church",
  description: page.description,
};
