/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/preschool/pages/PreschoolReviewsPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";

export { PreschoolReviewsPage as default } from "@/features/preschool/pages/PreschoolReviewsPage";

export const metadata: Metadata = {
  title: "Parent Reviews",
  description:
    "Read reviews from families at Victory Lutheran Preschool in Jacksonville, Florida, and see why parents choose our 2K, 3K and VPK programs.",
};
