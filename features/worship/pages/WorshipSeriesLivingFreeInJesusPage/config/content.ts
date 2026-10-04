/** @edit-guide /worship-series-living-free-in-jesus/ content and section order from the public snapshot. Edit here; TSX/Tailwind presentation lives in EditorialPage. Review dated content before publication. */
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
            text: "Living Free in Jesus",
          },
        ],
      },
    ],
    layout: "reading",
  },
  {
    id: "worshipserieslivingfreeinjesuspage-1",
    body: [
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "text",
            text: "May the Lord continue to open our eyes, ears, and heart to what He has done to set us free from ourselves and our sin,\u00a0and thus enabled to live the life He calls us to live\u2014living free\u00a0in Jesus.",
          },
        ],
      },
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "text",
            text: "Our worship follows this pattern:",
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
                type: "text",
                text: "Ash Wednesday (Feb. 18) \u2013 Free\u00a0from\u00a0Guilt",
              },
            ],
          },
          {
            type: "rich",
            tag: "li",
            children: [
              {
                type: "text",
                text: "Lent Midweek 1\u00a0(Feb. 25)\u00a0\u2013 Free\u00a0from\u00a0Stress\u00a0and\u00a0Worry",
              },
            ],
          },
          {
            type: "rich",
            tag: "li",
            children: [
              {
                type: "text",
                text: "Lent Midweek 2 (Mar. 4) \u2013 Free\u00a0from\u00a0Fear",
              },
            ],
          },
          {
            type: "rich",
            tag: "li",
            children: [
              {
                type: "text",
                text: "Lent Midweek 3 (Mar. 11) \u2013 Free\u00a0from\u00a0Loneliness",
              },
            ],
          },
          {
            type: "rich",
            tag: "li",
            children: [
              {
                type: "text",
                text: "Lent Midweek 4 (Mar. 18) \u2013 Free\u00a0from\u00a0Self\u2011Will",
              },
            ],
          },
          {
            type: "rich",
            tag: "li",
            children: [
              {
                type: "text",
                text: "Lent Midweek 5 (Mar. 25) \u2013 Free\u00a0from\u00a0the\u00a0Love\u00a0of\u00a0Money",
              },
            ],
          },
          {
            type: "rich",
            tag: "li",
            children: [
              {
                type: "text",
                text: "Maundy Thursday (Apr. 2) \u2013 Free\u00a0to\u00a0Know\u00a0the\u00a0Truth",
              },
            ],
          },
          {
            type: "rich",
            tag: "li",
            children: [
              {
                type: "text",
                text: "Good Friday (Apr. 3) \u2013 Free\u00a0from\u00a0the\u00a0Fear\u00a0of\u00a0Death",
              },
            ],
          },
          {
            type: "rich",
            tag: "li",
            children: [
              {
                type: "text",
                text: "Easter Sunday (Apr. 5) \u2013 Free\u00a0through\u00a0the\u00a0Risen\u00a0Lord",
              },
            ],
          },
        ],
      },
    ],
    layout: "reading",
  },
];
