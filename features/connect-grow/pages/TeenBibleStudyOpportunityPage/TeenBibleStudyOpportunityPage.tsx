/** @edit-guide /teen-bible-study-opportunity/ composition. Page copy lives in config/content.ts; shared TSX/Tailwind presentation lives in components/content/EditorialPage. */
import { EditorialPage } from "@/components/content/EditorialPage";
import { sections } from "./config/content";
export function TeenBibleStudyOpportunityPage() {
  return (
    <EditorialPage
      route="/teen-bible-study-opportunity/"
      title="Teen Bible Study Opportunity!"
      sections={sections}
      contact={true}
    />
  );
}
