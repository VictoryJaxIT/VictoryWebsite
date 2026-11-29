/** @edit-guide /teen-bible-study-opportunity/ content and section order, preserved from the public snapshot. Edit here; shared presentation lives in EditorialPage/EditorialContent. Dates and legacy form destinations require staff review. */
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
            text: "Teen Bible Study Opportunity!",
          },
        ],
      },
    ],
    layout: "reading",
  },
  {
    id: "teenbiblestudyopportunitypage-1",
    body: [
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "rich",
            tag: "b",
            children: [
              {
                type: "text",
                text: "When:",
              },
            ],
          },
          {
            type: "text",
            text: " February 16th at 7:00pm",
          },
        ],
      },
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "text",
            text: "WELS National Teen Bible Study is an online opportunity for teens across the country to digitally connect with each other around the Word.",
          },
        ],
      },
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "text",
            text: "This quarterly, WELS pastor-led Bible study is a great opportunity for teens to interact and study with others who share their faith from around the country. To learn more about the program, read about it ",
          },
          {
            type: "rich",
            tag: "a",
            children: [
              {
                type: "text",
                text: "here",
              },
            ],
            href: "https://wels.net/serving-you/christian-life/discipleship/national-teen-bible-study/",
          },
          {
            type: "text",
            text: " on the WELS website. Teens must register to participate. You can register ",
          },
          {
            type: "rich",
            tag: "a",
            children: [
              {
                type: "text",
                text: "here",
              },
            ],
            href: "https://wels.zoom.us/meeting/register/tZ0tf-mtqzsqEtfxetlOW3lTKWtXTg8gIsXJ",
          },
          {
            type: "text",
            text: ".",
          },
        ],
      },
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "rich",
            tag: "b",
            children: [
              {
                type: "text",
                text: "Upcoming Bible Study Theme: Love to the Fullest",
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
            text: "Some sources claim that there have been over 100 million songs written in our world about the topic of love. Everyone\u2019s talking\u2014or singing\u2014about it, but what exactly is love? What does it look like? How do we know when we find it? How do we know how to show it? This interactive online Bible study for teens will explore those questions and more as we look closely at Jesus and find out what is \u201cLove to the Fullest.\u201d",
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
                    text: "Learn More",
                  },
                ],
              },
            ],
          },
        ],
        href: "https://wels.net/serving-you/christian-life/discipleship/national-teen-bible-study/",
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
                    text: "Register",
                  },
                ],
              },
            ],
          },
        ],
        href: "https://wels.zoom.us/meeting/register/tZ0tf-mtqzsqEtfxetlOW3lTKWtXTg8gIsXJ",
      },
    ],
    layout: "reading",
  },
];
