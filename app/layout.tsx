/**
 * @edit-guide
 * Global document shell and shared header/footer. Edit metadata defaults and site-wide composition here; page bodies belong in features/.
 * The staff dashboard (/admin) hides the header and footer itself; see features/admin/components/AdminShell.
 */
import { PreviewReady } from "@/features/editor/components/PreviewReady";
import type { Metadata } from "next";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { AuthHashRedirect } from "@/features/admin/components/AuthHashRedirect";
import "@/styles/index.css";

// Staff edits refresh pages immediately; this is a safety net so pages never stay stale for long.
export const revalidate = 300;

export const metadata: Metadata = {
  title: {
    default: "Home - Victory Lutheran Church",
    template: "%s - Victory Lutheran Church",
  },
  description:
    "Worship with us this weekend and experience the joy that comes from knowing your victory is assured through Jesus.",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <PreviewReady />
        <Header />
        {children}
        <Footer />
        <AuthHashRedirect />
      </body>
    </html>
  );
}
