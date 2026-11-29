/** @edit-guide Modern page content. Edit copy, links and section order here; shared TSX/Tailwind layout lives in EditorialPage. */
import type { EditorialSection } from "@/components/content/EditorialPage";
export const sections: EditorialSection[] = [
  {
    id: "sermonspage-3",
    body: [
      {
        type: "rich",
        tag: "p",
        children: [
          {
            type: "text",
            text: "Welcome to the Victory Lutheran Church Sermons Podcast, where you can listen to weekly messages from Victory in Jacksonville, Florida. Each episode features a sermon from Pastor Jonathan Kolander or a guest preacher, focused on helping you understand the Bible and follow Jesus in everyday life. Whether you’re catching up on a message you missed or just listening during the week, our hope is that these sermons encourage you, challenge you, and point you toward Christ. New episodes are posted weekly.",
          },
        ],
      },
      {
        type: "button",
        href: "https://podcasts.apple.com/us/podcast/victory-lutheran-church-sermons/id1884065561",
        text: "Apple Podcasts",
      },
      {
        type: "button",
        href: "https://music.amazon.com/podcasts/60598b02-3304-40d4-9dca-ab8fa8dda5db/victory-lutheran-church-sermons",
        text: "Amazon Music",
      },
    ],
    image: {
      type: "image",
      src: "/assets/victory/a70268ddb928-Still-2026-02-24-140438_1.13.1_Square.avif",
      alt: "",
      width: 1080,
      height: 1080,
    },
    title: "Messages for the week ahead.",
    eyebrow: "Victory Sermons",
  },
  {
    id: "sermonspage-2",
    body: [
      {
        type: "embed",
        src: "https://embed.podcasts.apple.com/us/podcast/victory-lutheran-church-sermons/id1884065561?itscg=30200&itsct=podcast_box_player&ls=1&mttnsubad=1884065561&theme=auto",
        title: "Media player",
        height: "450",
      },
    ],
    layout: "reading",
    title: "Listen Online",
    eyebrow: "Weekly Messages",
  },
  {
    id: "sermon-archive",
    title: "Sermon Archive",
    layout: "cards",
    body: [
      {
        type: "rich",
        tag: "article",
        children: [
          {
            type: "image",
            src: "/assets/victory/285fc65a451e-260329_Continue-to-Confess-Jesus-as-Lord-wImage-mp3-image-150x150.jpg",
            alt: "Victory Lutheran Church Sermons",
            width: 1000,
            height: 700,
          },
          {
            type: "rich",
            tag: "h3",
            children: [
              {
                type: "rich",
                tag: "a",
                href: "/podcast/continue-to-confess-jesus-as-lord-sermon/",
                children: [
                  {
                    type: "text",
                    text: "Continue to Confess Jesus as Lord - Sermon - Philippians 2",
                  },
                ],
              },
            ],
          },
          {
            type: "rich",
            tag: "a",
            href: "/podcast/continue-to-confess-jesus-as-lord-sermon/",
            children: [
              {
                type: "text",
                text: "Listen to Sermon",
              },
            ],
          },
        ],
      },
      {
        type: "rich",
        tag: "article",
        children: [
          {
            type: "image",
            src: "/assets/victory/2bb284eba159-260325_Living-Free-in-Jesus_Free-from-the-Love-of-Money-wImage-mp3-image-150x150.jpg",
            alt: "Victory Lutheran Church Sermons",
            width: 1000,
            height: 700,
          },
          {
            type: "rich",
            tag: "h3",
            children: [
              {
                type: "rich",
                tag: "a",
                href: "/podcast/living-free-in-jesus-free-from-the-love-of-money-sermon/",
                children: [
                  {
                    type: "text",
                    text: "Living Free in Jesus: Free from the Love of Money",
                  },
                ],
              },
            ],
          },
          {
            type: "rich",
            tag: "a",
            href: "/podcast/living-free-in-jesus-free-from-the-love-of-money-sermon/",
            children: [
              {
                type: "text",
                text: "Listen to Sermon",
              },
            ],
          },
        ],
      },
      {
        type: "rich",
        tag: "article",
        children: [
          {
            type: "image",
            src: "/assets/victory/9929e0d3606c-260322_Your-Suffering-Is-Not-for-Naught-wImage-mp3-image-150x150.jpg",
            alt: "Victory Lutheran Church Sermons",
            width: 1000,
            height: 700,
          },
          {
            type: "rich",
            tag: "h3",
            children: [
              {
                type: "rich",
                tag: "a",
                href: "/podcast/your-suffering-is-not-for-naught-sermon/",
                children: [
                  {
                    type: "text",
                    text: "Your Suffering Is Not for Naught",
                  },
                ],
              },
            ],
          },
          {
            type: "rich",
            tag: "a",
            href: "/podcast/your-suffering-is-not-for-naught-sermon/",
            children: [
              {
                type: "text",
                text: "Listen to Sermon",
              },
            ],
          },
        ],
      },
      {
        type: "rich",
        tag: "article",
        children: [
          {
            type: "image",
            src: "/assets/victory/7a68e49c7319-260318_Living-Free-in-Jesus_Free-from-Self-Will-wImage-mp3-image-150x150.jpg",
            alt: "Victory Lutheran Church Sermons",
            width: 1000,
            height: 700,
          },
          {
            type: "rich",
            tag: "h3",
            children: [
              {
                type: "rich",
                tag: "a",
                href: "/podcast/living-free-in-jesus-free-from-self-will-sermon/",
                children: [
                  {
                    type: "text",
                    text: "Living Free in Jesus: Free from Self-Will",
                  },
                ],
              },
            ],
          },
          {
            type: "rich",
            tag: "a",
            href: "/podcast/living-free-in-jesus-free-from-self-will-sermon/",
            children: [
              {
                type: "text",
                text: "Listen to Sermon",
              },
            ],
          },
        ],
      },
      {
        type: "rich",
        tag: "article",
        children: [
          {
            type: "image",
            src: "/assets/victory/1305ade1915c-260315_God-Be-Praised-You-Can-See-wImage-mp3-image-150x150.jpg",
            alt: "Victory Lutheran Church Sermons",
            width: 1000,
            height: 700,
          },
          {
            type: "rich",
            tag: "h3",
            children: [
              {
                type: "rich",
                tag: "a",
                href: "/podcast/god-be-praised-you-can-see-sermon/",
                children: [
                  {
                    type: "text",
                    text: "God Be Praised You Can See - Sermon",
                  },
                ],
              },
            ],
          },
          {
            type: "rich",
            tag: "a",
            href: "/podcast/god-be-praised-you-can-see-sermon/",
            children: [
              {
                type: "text",
                text: "Listen to Sermon",
              },
            ],
          },
        ],
      },
      {
        type: "rich",
        tag: "article",
        children: [
          {
            type: "image",
            src: "/assets/victory/1c303fc7b59d-260311_Living-Free-in-Jesus_Free-from-Loneliness-wImage-mp3-image-150x150.jpg",
            alt: "Victory Lutheran Church Sermons",
            width: 1000,
            height: 700,
          },
          {
            type: "rich",
            tag: "h3",
            children: [
              {
                type: "rich",
                tag: "a",
                href: "/podcast/living-free-in-jesus-free-from-loneliness-sermon/",
                children: [
                  {
                    type: "text",
                    text: "Living Free in Jesus: Free from Loneliness",
                  },
                ],
              },
            ],
          },
          {
            type: "rich",
            tag: "a",
            href: "/podcast/living-free-in-jesus-free-from-loneliness-sermon/",
            children: [
              {
                type: "text",
                text: "Listen to Sermon",
              },
            ],
          },
        ],
      },
      {
        type: "rich",
        tag: "article",
        children: [
          {
            type: "image",
            src: "/assets/victory/5923341fdb87-260308_Dont-Doubt-that-The-Lord-Is-Among-Us-wImage-mp3-image-150x150.png",
            alt: "Victory Lutheran Church Sermons",
            width: 1000,
            height: 700,
          },
          {
            type: "rich",
            tag: "h3",
            children: [
              {
                type: "rich",
                tag: "a",
                href: "/podcast/dont-doubt-the-lord-is-among-us-sermon/",
                children: [
                  {
                    type: "text",
                    text: "Don't Doubt that the Lord Is Among Us - Encouraging Sermon",
                  },
                ],
              },
            ],
          },
          {
            type: "rich",
            tag: "a",
            href: "/podcast/dont-doubt-the-lord-is-among-us-sermon/",
            children: [
              {
                type: "text",
                text: "Listen to Sermon",
              },
            ],
          },
        ],
      },
      {
        type: "rich",
        tag: "article",
        children: [
          {
            type: "image",
            src: "/assets/victory/dee365a1f0ca-260304_Living-Free-in-Jesus_Free-from-Fear-wImage-mp3-image-150x150.png",
            alt: "Victory Lutheran Church Sermons",
            width: 1000,
            height: 700,
          },
          {
            type: "rich",
            tag: "h3",
            children: [
              {
                type: "rich",
                tag: "a",
                href: "/podcast/living-free-in-jesus-free-from-fear/",
                children: [
                  {
                    type: "text",
                    text: "Living Free in Jesus: Free from Fear - Sermon",
                  },
                ],
              },
            ],
          },
          {
            type: "rich",
            tag: "a",
            href: "/podcast/living-free-in-jesus-free-from-fear/",
            children: [
              {
                type: "text",
                text: "Listen to Sermon",
              },
            ],
          },
        ],
      },
    ],
  },
];
