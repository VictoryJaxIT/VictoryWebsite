/** @edit-guide Browser-only staff pilot. Enable only on the private development host. */
import { notFound } from "next/navigation";
import { WebsiteEditor } from "@/features/editor/components/WebsiteEditor";
import pages from "@/content/generated/pages.json";
import { parseSlideshow } from "@/lib/slideshow/schema";
import defaults from "@/features/home/config/slideshow-defaults.json";

// Evaluate server configuration per request, including production Netlify builds.
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Website editor",
  robots: { index: false, follow: false },
};
export default function EditWebsitePage() {
  if (
    process.env.NODE_ENV !== "development" &&
    process.env.VICTORY_SLIDESHOW_PILOT_ENABLED !== "true"
  )
    notFound();
  const slideshow = parseSlideshow(defaults);
  if (!slideshow) notFound();
  return (
    <WebsiteEditor
      initial={slideshow}
      pages={pages.map(({ route, title }) => ({ route, title }))}
    />
  );
}
