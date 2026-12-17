/** @edit-guide Route adapter: delegates to features/admin/pages/PhotoLibraryPage/. */
import type { Metadata } from "next";

export { PhotoLibraryPage as default } from "@/features/admin/pages/PhotoLibraryPage";

export const metadata: Metadata = { title: "Photo library" };
