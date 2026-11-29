/** @edit-guide Page composition for /start/. Edit section order here and each section in its own components folder. Preserve inbound anchors. */
import { WelcomeSection } from "./components/WelcomeSection";
import { VisitDetails } from "./components/VisitDetails";
import { WhatToExpect } from "./components/WhatToExpect";
import { VisitorQuestions } from "./components/VisitorQuestions";
import { NextStepsSection } from "./components/NextStepsSection";

export function StartHerePage() {
  return (
    <main id="content">
      <WelcomeSection />
      <WhatToExpect />
      <VisitorQuestions />
      <VisitDetails />
      <NextStepsSection />
    </main>
  );
}
