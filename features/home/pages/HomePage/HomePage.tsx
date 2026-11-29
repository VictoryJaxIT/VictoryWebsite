/**
 * @edit-guide
 * Homepage section order. Each named section owns its copy and Tailwind layout in components/.
 * The original migration snapshot remains available as reference; this page no longer renders it.
 */
import { HeroSlideshow } from "./components/HeroSlideshow";
import { WelcomeSection } from "./components/WelcomeSection";
import { WorshipSection } from "./components/WorshipSection";
import { ConnectSection } from "./components/ConnectSection";
import { EventsSection } from "./components/EventsSection";
import { FamiliesSection } from "./components/FamiliesSection";
import { VisitSection } from "./components/VisitSection";
import { GivingSection } from "./components/GivingSection";

export function HomePage() {
  return (
    <main id="content" className="reference-page homepage">
      <HeroSlideshow />
      <WelcomeSection />
      <WorshipSection />
      <ConnectSection />
      <EventsSection />
      <FamiliesSection />
      <VisitSection />
      <GivingSection />
    </main>
  );
}
