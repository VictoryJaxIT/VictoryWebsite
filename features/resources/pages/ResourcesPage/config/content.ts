/** @edit-guide /resources/ content and section order from the public snapshot. Edit here; TSX/Tailwind presentation lives in EditorialPage. Review dated content before publication. */
import type { EditorialSection } from "@/components/content/EditorialPage";
export const sections: EditorialSection[] = [
  {
    id: "resourcespage-1",
    body: [
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "text",
            text: "Check back soon to see all kinds of resources related to Victory and our ministry!",
          },
        ],
      },
      {
        type: "button",
        href: "/",
        text: "Back to Home",
      },
    ],
    title: "Coming Soon!",
    eyebrow: "Under construction",
    layout: "reading",
  },
];
