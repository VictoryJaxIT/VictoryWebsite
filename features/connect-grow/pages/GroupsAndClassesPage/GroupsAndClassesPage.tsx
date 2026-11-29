/** @edit-guide /connect/ composition. Section folders own layout; config/classes.ts owns class copy and schedules. */
import { PageHero } from "@/components/content/PageHero";
import { pageHeroes } from "@/config/pageHeroes";
import { ClassesSection } from "./components/ClassesSection";
import { GroupsSection } from "./components/GroupsSection";
import { PreschoolSection } from "./components/PreschoolSection";
export function GroupsAndClassesPage() {
  return (
    <main id="content">
      <PageHero
        title="Groups and Classes"
        image={pageHeroes["/connect/"].image}
      />
      <ClassesSection />
      <GroupsSection />
      <PreschoolSection />
    </main>
  );
}
