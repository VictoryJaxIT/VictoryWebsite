/** @edit-guide Youth Group section layout. Keep styling in TSX/Tailwind and captured content in config/youth.ts. */
import { SectionFrame } from "@/components/content/SectionFrame";
import { SectionHeading } from "@/components/content/SectionHeading";
import { SectionPhoto } from "@/components/content/SectionPhoto";
import { ActionLink } from "@/components/content/ActionLink";
import { news } from "../../config/youth";
export function YouthNews() {
  return (
    <SectionFrame id="youth-news">
      <SectionHeading
        id="youth-news"
        eyebrow="Youth News"
        title="Stories and opportunities."
      />
      <div className="tw:grid tw:gap-7 tw:md:grid-cols-3">
        {news.map((item) => (
          <article
            key={item.href}
            className="tw:overflow-hidden tw:rounded-[28px] tw:bg-victory-mist"
          >
            <SectionPhoto
              src={item.image}
              alt={item.title}
              contain={item.contain}
            />
            <div className="tw:p-5">
              <p className="tw:mb-3 tw:text-sm tw:text-victory-blue">
                {item.date}
              </p>
              <h3 className="tw:mb-3 tw:font-heading tw:text-2xl">
                {item.title}
              </h3>
              <p className="tw:mb-3 tw:text-base tw:leading-relaxed">
                {item.description}
              </p>
              <ActionLink href={item.href} secondary compact>
                Read the Story<span className="tw:sr-only">: {item.title}</span>
              </ActionLink>
            </div>
          </article>
        ))}
      </div>
    </SectionFrame>
  );
}
