/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/next-steps/pages/NextStepsPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";
import { getPublicPage } from "@/lib/content/pages";

export { NextStepsPage as default } from "@/features/next-steps/pages/NextStepsPage";

const page = getPublicPage("/next/")!;
export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};
