/**
 * @edit-guide
 * Route adapter: edit URL-level metadata here. Edit visible page composition in features/preschool/pages/PreschoolHomePage/; this file delegates to that feature component.
 */
import type { Metadata } from "next";

export { PreschoolHomePage as default } from "@/features/preschool/pages/PreschoolHomePage";

export const metadata: Metadata = {
  title: "Victory Lutheran Preschool",
  description:
    "A Christian preschool in Jacksonville, Florida, offering 2K/3K preschool and free Florida VPK for 4-year-olds, with lessons for life and eternity.",
};
