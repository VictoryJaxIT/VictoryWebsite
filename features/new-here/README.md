# New Here

`pages/StartHerePage/StartHerePage.tsx` owns `/start/` and section order. Each section has its own folder under `components/`: WelcomeSection, VisitDetails, WhatToExpect, VisitorQuestions and NextStepsSection.

Edit original visitor copy and all six FAQ answers in `config/startHere.ts`. Edit service times, address, map and contact destinations in VisitDetails. Existing guidance was transcribed from the captured page; no parking instructions or new visitor policies were invented. The generated migration snapshot remains reference material.

Preserve the inbound anchors `planYourVisit`, `whatToExpect` and `nextSteps`. FAQs use native details/summary for keyboard support without client JavaScript. The visit section uses a direct Get Directions link instead of an embedded map.

Shared Tailwind presentation lives in `components/content/SectionFrame`, `SectionHeading`, `ActionLink`, `ActionGroup`, `SectionPhoto` and `PhotoCard`. Homepage aliases use those same implementations. Keep page-specific components here rather than importing another feature's private components.

Validation: lint; production build; Edge, Firefox and WebKit at 320, 390, 768, 1440 and 2560px; one h1, six working FAQs, all local images loaded, preserved anchors and no horizontal overflow. External map rendering is provider-dependent; actual iOS Safari was not tested.

Start Here focuses on first-visit preparation. The welcome is brief, online worship stays a link beside service times, FAQs end with a contact link, and Next Steps is one compact invitation. Groups/classes/events cards and the separate contact section belong on other pages rather than repeating here.

Page flow: Welcome, What to Expect, FAQs, Plan Your Visit, Next Steps. Service times and contact details share one column beside the church photo; the homepage Plan Your Visit link still jumps directly to this section. The Start Here introduction has no repeated navigation row.
