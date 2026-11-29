/** @edit-guide /privacy/ composition. Page copy lives in config/content.ts; shared TSX/Tailwind presentation lives in components/content/EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function PrivacyPage() {
  return (
    <EditorialPage
      route="/privacy/"
      title="Privacy Policy"
      sections={sections}
      contact={true}
    />
  );
}
