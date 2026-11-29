/** @edit-guide Photo-led class cards match the shared ministry cards. Classes without a captured photo use a compact mist panel. */
import { ActionLink } from "@/components/content/ActionLink";
import { SectionPhoto } from "@/components/content/SectionPhoto";
type ClassInfo = {
  title: string;
  schedule?: string;
  description: string;
  href?: string;
  label?: string;
  image?: string;
  alt?: string;
};
export function ClassListing({ item }: { item: ClassInfo }) {
  return (
    <article
      className={
        "tw:overflow-hidden tw:rounded-[28px] " +
        (item.image ? "tw:bg-white" : "tw:bg-victory-mist")
      }
    >
      {item.image && <SectionPhoto src={item.image} alt={item.alt ?? ""} />}
      <div className="tw:p-5 tw:md:p-7">
        <h4 className="tw:mb-3 tw:font-heading tw:text-3xl tw:leading-tight tw:text-victory-ink">
          {item.title}
        </h4>
        {item.schedule && (
          <p className="tw:mb-3 tw:text-sm tw:font-medium tw:text-victory-blue">
            {item.schedule}
          </p>
        )}
        <p className="tw:mb-3 tw:leading-relaxed">{item.description}</p>
        {item.href && (
          <ActionLink href={item.href} secondary compact>
            {item.label}
          </ActionLink>
        )}
      </div>
    </article>
  );
}
