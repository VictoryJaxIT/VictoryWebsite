/** @edit-guide /about/ composition. Page copy lives in config/content.ts; shared TSX/Tailwind presentation lives in components/content/EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function AboutPage() {
  return (
    <EditorialPage
      route="/about/"
      title="About Us"
      sections={sections}
      contact={true}
    />
  );
}
