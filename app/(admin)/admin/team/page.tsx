/** @edit-guide Route adapter: delegates to features/admin/pages/TeamPage/. */
import type { Metadata } from "next";

export { TeamPage as default } from "@/features/admin/pages/TeamPage";

export const metadata: Metadata = { title: "Team" };
