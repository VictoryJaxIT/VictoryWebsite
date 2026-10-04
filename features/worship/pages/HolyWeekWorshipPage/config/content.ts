/** @edit-guide /holy-week-worship/ content and section order from the public snapshot. Edit here; TSX/Tailwind presentation lives in EditorialPage. Review dated content before publication. */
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
            text: "Holy Week Worship",
          },
        ],
      },
    ],
    layout: "reading",
  },
  {
    id: "holyweekworshippage-1",
    body: [
      {
        type: "rich",
        tag: "h2",
        children: [
          {
            type: "text",
            text: "Follow the Footsteps of Christ's Passion",
          },
        ],
      },
      {
        type: "rich",
        tag: "h2",
        children: [
          {
            type: "text",
            text: "Worship with us this Holy Week.",
          },
        ],
      },
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "text",
            text: "Holy Week takes place each year at the end of the Season of Lent, and is the week preceding Easter Sunday. It begins with Palm Sunday one week before Easter, continues through Maundy Thursday and Good Friday, and culminates with the Victory celebration of our Savior on Easter Sunday. Check out worship dates and times below.",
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
                    text: "Palm Sunday",
                  },
                ],
              },
            ],
          },
        ],
        href: "#palm-sunday",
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
                    text: "Maundy Thursday",
                  },
                ],
              },
            ],
          },
        ],
        href: "#maundy-thursday",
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
                    text: "Good Friday",
                  },
                ],
              },
            ],
          },
        ],
        href: "#good-friday",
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
                    text: "Easter Sunday",
                  },
                ],
              },
            ],
          },
        ],
        href: "#easter-sunday",
      },
      {
        type: "rich",
        tag: "span",
        anchor: "palm-sunday",
        children: [],
      },
      {
        type: "rich",
        tag: "span",
        anchor: "maundy-thursday",
        children: [],
      },
      {
        type: "image",
        src: "/assets/victory/1f73ad722ee4-3-scaled.avif",
        alt: "",
        width: 2560,
        height: 1440,
      },
      {
        type: "rich",
        tag: "span",
        anchor: "good-friday",
        children: [],
      },
      {
        type: "image",
        src: "/assets/victory/422335ccd091-4-scaled.avif",
        alt: "",
        width: 2560,
        height: 1440,
      },
      {
        type: "rich",
        tag: "span",
        anchor: "easter-sunday",
        children: [],
      },
      {
        type: "image",
        src: "/assets/victory/4ccbb947ef4d-5-scaled.avif",
        alt: "",
        width: 2560,
        height: 1440,
      },
    ],
    image: {
      type: "image",
      src: "/assets/victory/7badc0e616ba-2-scaled.avif",
      alt: "",
      width: 2560,
      height: 1440,
    },
  },
];
