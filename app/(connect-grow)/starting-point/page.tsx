/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/connect-grow/pages/StartingPointPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { StartingPointPage as default } from "@/features/connect-grow/pages/StartingPointPage";

const page = getPublicPage("/starting-point/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
