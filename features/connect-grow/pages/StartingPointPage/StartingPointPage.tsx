/** @edit-guide /starting-point/ composition. Edit the introduction and registration in their dedicated component folders. */
import { PageHero } from "@/components/content/PageHero";
import { pageHeroes } from "@/config/pageHeroes";
import { ClassIntroduction } from "./components/ClassIntroduction";
import { RegistrationSection } from "./components/RegistrationSection";
export function StartingPointPage() {
  return (
    <main id="content">
      <PageHero
        title="Starting Point"
        image={pageHeroes["/starting-point/"].image}
      />
      <ClassIntroduction />
      <RegistrationSection />
    </main>
  );
}
