/** @edit-guide /category/uncategorized/ content and section order, preserved from the public snapshot. Edit here; shared presentation lives in EditorialPage/EditorialContent. Dates and legacy form destinations require staff review. */
import type { EditorialSection } from "@/components/content/EditorialPage";
export const sections: EditorialSection[] = [
  {
    id: "articles-2",
    title: "From the Archive",
    layout: "cards",
    body: [
      {
        type: "rich",
        tag: "article",
        children: [
          {
            type: "rich",
            tag: "div",
            children: [
              {
                type: "rich",
                tag: "a",
                children: [
                  {
                    type: "rich",
                    tag: "div",
                    children: [
                      {
                        type: "image",
                        src: "/assets/victory/fc2231f12dad-1-300x169.png",
                        alt: "",
                        width: 300,
                        height: 169,
                      },
                    ],
                  },
                ],
                href: "/holy-week-worship/",
              },
              {
                type: "rich",
                tag: "div",
                children: [
                  {
                    type: "rich",
                    tag: "h3",
                    children: [
                      {
                        type: "rich",
                        tag: "a",
                        children: [
                          {
                            type: "text",
                            text: "\n\t\t\t\tHoly Week Worship\t\t\t",
                          },
                        ],
                        href: "/holy-week-worship/",
                      },
                    ],
                  },
                  {
                    type: "rich",
                    tag: "div",
                    children: [
                      {
                        type: "rich",
                        tag: "p",
                        children: [
                          {
                            type: "text",
                            text: "Follow the Footsteps of Christ\u2019s Passion Worship with us this Holy Week. Holy Week takes place each year at the end of the Season of",
                          },
                        ],
                      },
                    ],
                  },
                ],
              },
              {
                type: "rich",
                tag: "div",
                children: [
                  {
                    type: "rich",
                    tag: "span",
                    children: [
                      {
                        type: "text",
                        text: "\n\t\t\tadmin\t\t",
                      },
                    ],
                  },
                  {
                    type: "rich",
                    tag: "span",
                    children: [
                      {
                        type: "text",
                        text: "\n\t\t\tMarch 24, 2026\t\t",
                      },
                    ],
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
];
