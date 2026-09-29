/** @edit-guide Matching ministry cards with local photos, heading, short introduction and action. */
import { HomePhoto } from "../HomePhoto";
import { HomeAction } from "../HomeAction";
export function HomeCard({
  title,
  description,
  image,
  alt,
  href,
  label,
}: {
  title: string;
  description: string;
  image: string;
  alt: string;
  href: string;
  label: string;
}) {
  return (
    <article className="tw:flex tw:h-full tw:flex-col tw:overflow-hidden tw:rounded-[28px] tw:bg-white">
      <HomePhoto src={image} alt={alt} />
      <div className="tw:flex tw:flex-1 tw:flex-col tw:items-start tw:p-7">
        <h3 className="tw:mb-4 tw:text-3xl tw:leading-tight tw:text-victory-ink">
          {title}
        </h3>
        <p className="tw:mb-6 tw:text-base tw:leading-relaxed">{description}</p>
        <div className="tw:mt-auto">
          <HomeAction href={href} secondary>
            {label}
          </HomeAction>
        </div>
      </div>
    </article>
  );
}
