/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/preschool/pages/PreschoolNewsletterPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";

export { PreschoolNewsletterPage as default } from "@/features/preschool/pages/PreschoolNewsletterPage";

export const metadata: Metadata = {
  title: "Newsletter",
  description:
    "Sample pages from the monthly Victory Lutheran Preschool newsletter. Enrolled families receive the current edition by email each month.",
};
