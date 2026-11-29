/** @edit-guide Shared modern layouts for informational pages, articles, archives and media. Edit page content in features/<feature>/pages/<Page>/config/content.ts. */
import Image from "next/image";
import type { ContentNode } from "@/types/content";
import { PageHero } from "@/components/content/PageHero";
import { EditorialContent } from "@/components/content/EditorialContent";
import { SectionHeading } from "@/components/content/SectionHeading";
import { ActionLink } from "@/components/content/ActionLink";
import { pageHeroes } from "@/config/pageHeroes";
export interface EditorialSection {
  id: string;
  title?: string;
  eyebrow?: string;
  body: ContentNode[];
  image?: ContentNode;
  layout?: "cards" | "reading";
}
export function EditorialPage({
  route,
  title,
  sections,
  contact = true,
}: {
  route: string;
  title: string;
  sections: EditorialSection[];
  contact?: boolean;
}) {
  const hero = pageHeroes[route];
  return (
    <main id="content">
      <PageHero
        title={
          hero?.title ||
          (route.startsWith("/podcast/") ? title.split(" - Sermon")[0] : title)
        }
        image={
          hero?.image ||
          "/assets/victory/7fbb04f8015f-victory-front-outside-day.jpeg"
        }
      />
      {sections.map((section, index) => (
        <section
          key={section.id}
          id={section.id}
          aria-labelledby={section.title ? section.id + "-title" : undefined}
          className={
            "tw:px-5 tw:py-10 tw:md:px-6 tw:md:py-20 " +
            (index % 2 ? "tw:bg-victory-mist" : "tw:bg-white")
          }
        >
          <div
            className={
              "tw:mx-auto tw:max-w-victory " +
              (section.image
                ? "tw:grid tw:items-center tw:gap-7 tw:md:grid-cols-2 tw:md:gap-12"
                : "")
            }
          >
            <div
              className={
                "tw:min-w-0 " +
                (section.image && index % 2 ? "tw:md:order-2" : "") +
                (section.layout === "reading" && !section.image
                  ? " tw:mx-auto tw:max-w-3xl"
                  : "")
              }
            >
              {section.title && (
                <SectionHeading
                  id={section.id}
                  title={section.title}
                  eyebrow={section.eyebrow || ""}
                />
              )}
              <div
                className={
                  section.layout === "cards"
                    ? "tw:grid tw:gap-6 tw:md:grid-cols-2 tw:lg:grid-cols-3"
                    : "tw:space-y-4 tw:[overflow-wrap:anywhere]"
                }
              >
                <EditorialContent nodes={section.body} />
              </div>
            </div>
            {section.image && (
              <div
                className={"tw:min-w-0 " + (index % 2 ? "tw:md:order-1" : "")}
              >
                <Image
                  src={section.image.src!}
                  alt={section.image.alt || ""}
                  width={section.image.width || 1000}
                  height={Number(section.image.height) || 750}
                  unoptimized
                  sizes="(max-width: 767px) 100vw, 560px"
                  className="tw:mx-auto tw:block tw:h-auto tw:max-h-[560px] tw:w-full tw:max-w-full tw:rounded-[28px] tw:object-contain"
                />
              </div>
            )}
          </div>
        </section>
      ))}
      {contact && (
        <section
          aria-label="Contact Victory"
          className="tw:bg-victory-mist tw:px-5 tw:py-8"
        >
          <div className="tw:mx-auto tw:flex tw:max-w-victory tw:flex-wrap tw:items-center tw:justify-between tw:gap-4">
            <p className="tw:mb-0 tw:text-lg">
              Have questions? We would love to hear from you.
            </p>
            <ActionLink href="/contact/" secondary compact>
              Contact Us
            </ActionLink>
          </div>
        </section>
      )}
    </main>
  );
}
