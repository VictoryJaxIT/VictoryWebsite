/** @edit-guide Matching ministry cards with local photos, heading, short introduction and action. */
import { HomePhoto } from "../HomePhoto";
import { HomeActionGroup } from "../HomeActionGroup";
export function HomeCard({
  title,
  description,
  image,
  alt,
  href,
  label,
  relatedLinks = [],
}: {
  title: string;
  description: string;
  image: string;
  alt: string;
  href: string;
  label: string;
  relatedLinks?: readonly { label: string; href: string }[];
}) {
  return (
    <article className="tw:flex tw:h-full tw:flex-col tw:overflow-hidden tw:rounded-[28px] tw:bg-white">
      <HomePhoto src={image} alt={alt} />
      <div className="tw:flex tw:flex-1 tw:flex-col tw:items-start tw:p-5 tw:md:p-7">
        <h3 className="tw:mb-3 tw:text-3xl tw:leading-tight tw:text-victory-ink tw:md:mb-4">
          {title}
        </h3>
        <p className="tw:mb-3 tw:text-base tw:leading-relaxed">{description}</p>
        <HomeActionGroup primary={{ href, label }} supporting={relatedLinks} />
      </div>
    </article>
  );
}
