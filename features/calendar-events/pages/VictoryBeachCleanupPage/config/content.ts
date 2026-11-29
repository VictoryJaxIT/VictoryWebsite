/** @edit-guide /victory-beach-cleanup/ content and section order, preserved from the public snapshot. Edit here; shared presentation lives in EditorialPage/EditorialContent. Dates and legacy form destinations require staff review. */
import type { EditorialSection } from "@/components/content/EditorialPage";
export const sections: EditorialSection[] = [
  {
    id: "hero",
    body: [
      {
        type: "rich",
        tag: "span",
        anchor: "hero",
        children: [],
      },
      {
        type: "heading",
        tag: "h1",
        children: [
          {
            type: "text",
            text: "Victory Beach Cleanup",
          },
        ],
      },
    ],
    layout: "reading",
  },
  {
    id: "victorybeachcleanuppage-1",
    body: [
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "text",
            text: "Jacksonville, let\u2019s make a difference together!",
          },
        ],
      },
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "text",
            text: "Love our beach? Love our community? Then come join Victory Lutheran Church for a Beach Cleanup!",
          },
        ],
      },
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "text",
            text: "We\u2019re gathering at Jacksonville Beach on Saturday, August 29 at 9:00 a.m. to care for God\u2019s creation, serve our neighbors, and leave our beach a little better than we found it.",
          },
        ],
      },
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "text",
            text: "Everyone is welcome! Bring your friends, your family, and a willing heart to serve.\u00a0",
          },
        ],
      },
      {
        type: "rich",
        tag: "ul",
        children: [
          {
            type: "rich",
            tag: "li",
            children: [
              {
                type: "rich",
                tag: "span",
                children: [
                  {
                    type: "rich",
                    tag: "time",
                    children: [
                      {
                        type: "text",
                        text: "Saturday, August 29",
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            type: "rich",
            tag: "li",
            children: [
              {
                type: "rich",
                tag: "span",
                children: [
                  {
                    type: "rich",
                    tag: "time",
                    children: [
                      {
                        type: "text",
                        text: "9:00 AM",
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            type: "rich",
            tag: "li",
            children: [
              {
                type: "rich",
                tag: "span",
                children: [
                  {
                    type: "text",
                    text: "Jacksonville Beach (directly down from the Ocean Rescue Headquarters (lifeguard station)",
                  },
                ],
              },
            ],
          },
        ],
      },
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "rich",
            tag: "span",
            children: [
              {
                type: "text",
                text: "Let\u2019s keep our beach clean, healthy, and beautiful\u2014and make a difference in our community!",
              },
            ],
          },
        ],
      },
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "text",
            text: "Come serve with us and put your faith into action.",
          },
        ],
      },
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "text",
            text: "For more information call ",
          },
          {
            type: "rich",
            tag: "a",
            children: [
              {
                type: "text",
                text: "(904) 642-8900",
              },
            ],
            href: "tel:9046428900",
          },
          {
            type: "text",
            text: ".",
          },
        ],
      },
    ],
    image: {
      type: "image",
      src: "/assets/victory/8eb11c90803a-Beach-Clean-up-flyer.avif",
      alt: "",
      width: 1024,
      height: 1536,
    },
  },
];
