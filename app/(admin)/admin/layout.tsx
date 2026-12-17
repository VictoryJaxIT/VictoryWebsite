/**
 * @edit-guide
 * Route adapter for the staff dashboard. Sign-in and the dashboard frame live in
 * features/admin/components/AdminShell; pages live in features/admin/pages/.
 */
import type { Metadata } from "next";
import { AdminShell } from "@/features/admin/components/AdminShell";

export const metadata: Metadata = {
  title: { default: "Staff Dashboard", template: "%s · Staff Dashboard" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AdminShell>{children}</AdminShell>;
}
