/** @edit-guide Start Here WhatToExpect layout and actions. Original copy is in features/new-here/config/startHere.ts; shared presentation in components/content. */
import Image from "next/image";
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { startHereContent as copy } from "@/features/new-here/config/startHere";
const topics = [
  {
    title: "Welcome!",
    paragraphs: copy.arrival,
    image: "/assets/victory/59b78e7060a4-IMG_6152-683x1024.jpg",
    alt: "Victory pastor greeting a parishioner",
  },
  {
    title: "For Your Kids",
    paragraphs: copy.children,
    image: "/assets/victory/1eae34402efc-2024-MG_9830-768x1024.jpg",
    alt: "",
  },
  {
    title: "During Worship",
    paragraphs: copy.worship,
    image:
      "/assets/victory/76e4e3178508-297780743_2218018161692521_8479771850967803450_n-1024x768.jpg",
    alt: "",
  },
];
export function WhatToExpect() {
  return (
    <SectionFrame id="whatToExpect">
      <SectionHeading
        id="whatToExpect"
        eyebrow="Your first Sunday"
        title="What to Expect"
      />
      <div className="tw:grid tw:gap-10 tw:md:gap-16">
        {topics.map((topic, index) => (
          <article
            key={topic.title}
            className="tw:grid tw:items-center tw:gap-6 tw:md:grid-cols-2 tw:md:gap-14"
          >
            <div className={index === 1 ? "tw:md:order-2" : ""}>
              <h3 className="tw:text-3xl tw:leading-tight">{topic.title}</h3>
              <div className="tw:text-base tw:leading-relaxed tw:[&_p:last-child]:mb-0">
                {topic.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            <div
              className={
                "tw:flex tw:justify-center tw:rounded-[28px] tw:bg-victory-mist tw:p-3 " +
                (index === 1 ? "tw:md:order-1" : "")
              }
            >
              <Image
                src={topic.image}
                alt={topic.alt}
                width={800}
                height={1000}
                unoptimized
                sizes="(max-width:767px) 90vw, 500px"
                className="tw:block tw:h-[320px] tw:w-full tw:rounded-[20px] tw:object-contain tw:md:h-[420px]"
              />
            </div>
          </article>
        ))}
      </div>
    </SectionFrame>
  );
}
