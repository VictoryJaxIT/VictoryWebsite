/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/about/pages/StaffPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { StaffPage as default } from "@/features/about/pages/StaffPage";

const page = getPublicPage("/staff/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
