/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/preschool/pages/PreschoolTourPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";

export { PreschoolTourPage as default } from "@/features/preschool/pages/PreschoolTourPage";

export const metadata: Metadata = {
  title: "Request a Tour",
  description:
    "Request a campus tour at Victory Lutheran Preschool in Jacksonville, Florida, or contact our preschool director to schedule a visit.",
};
