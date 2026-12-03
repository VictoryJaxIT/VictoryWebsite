/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/preschool/pages/PreschoolFamilyResourcesPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";

export { PreschoolFamilyResourcesPage as default } from "@/features/preschool/pages/PreschoolFamilyResourcesPage";

export const metadata: Metadata = {
  title: "Family Resources",
  description:
    "Helpful links for parents curated by Victory Lutheran Preschool — spiritual parenting, early childhood resources, and local Florida links.",
};
