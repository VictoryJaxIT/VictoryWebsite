/** @edit-guide /vbs-2026/ content and section order, preserved from the public snapshot. Edit here; shared presentation lives in EditorialPage/EditorialContent. Dates and legacy form destinations require staff review. */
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
            text: "2026 Vacation Bible School",
          },
        ],
      },
    ],
    layout: "reading",
  },
  {
    id: "vbs2026page-1",
    body: [
      {
        type: "rich",
        tag: "h2",
        children: [
          {
            type: "text",
            text: "2026 Vacation Bible School",
          },
        ],
      },
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "text",
            text: "Get ready to \u201cSet Sail with the Son!\u201d at this summer\u2019s Vacation Bible School at Victory Lutheran Church & Preschool! Kids ages 3\u201311 are invited to join us on ",
          },
          {
            type: "rich",
            tag: "strong",
            children: [
              {
                type: "text",
                text: "Saturday, June 27, from 9:30am to noon",
              },
            ],
          },
          {
            type: "text",
            text: " for a morning packed with excitement, laughter, and faith-filled adventure. ",
          },
          {
            type: "rich",
            tag: "a",
            children: [
              {
                type: "text",
                text: "Sign up today!",
              },
            ],
            href: "https://forms.gle/TnFoCvsxFmfCzPAi7",
          },
        ],
      },
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "text",
            text: "Put on your deck shoes and get ready to pull up anchor as we sail into God\u2019s Word, meet new friends, and enjoy an unforgettable VBS experience! Children will discover amazing Bible stories through fun games, cool crafts, energetic music, and hands-on activities designed to keep everyone engaged and smiling.",
          },
        ],
      },
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "text",
            text: "After the morning festivities, all VBS families are invited to stay for a free hot dog cook-out immediately following the event.",
          },
        ],
      },
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "text",
            text: "Parents are encouraged to register their child or children through our online registration form to reserve their spot for this exciting summer adventure.",
          },
        ],
      },
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "text",
            text: "Come aboard for a morning of faith, friendship, and fun as we \u201cSet Sail with the Son!\u201d at Victory VBS!",
          },
        ],
      },
      {
        type: "rich",
        tag: "a",
        children: [
          {
            type: "rich",
            tag: "span",
            children: [
              {
                type: "rich",
                tag: "span",
                children: [
                  {
                    type: "text",
                    text: "Sign Up Here",
                  },
                ],
              },
            ],
          },
        ],
        href: "https://forms.gle/TnFoCvsxFmfCzPAi7",
      },
    ],
    image: {
      type: "image",
      src: "/assets/victory/176d0ead8491-set-sail-with-the-son.avif",
      alt: "",
      width: 1198,
      height: 1313,
    },
  },
];
