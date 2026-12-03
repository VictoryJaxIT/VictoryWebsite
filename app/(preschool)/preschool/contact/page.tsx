/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/preschool/pages/PreschoolContactPage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";

export { PreschoolContactPage as default } from "@/features/preschool/pages/PreschoolContactPage";

export const metadata: Metadata = {
  title: "Contact Victory Preschool",
  description:
    "Contact Victory Lutheran Preschool in Jacksonville, Florida by phone, email, or campus visit, and connect with us online.",
};
