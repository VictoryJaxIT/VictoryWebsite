/** @edit-guide Preschool section navigation shown beneath every preschool hero. Destinations live in features/preschool/config/program.ts. */
import { SiteLink } from "@/components/navigation/SiteLink";
import { preschoolRoutes } from "../../config/program";

export function PreschoolSubnav() {
  return (
    <nav
      aria-label="Preschool pages"
      className="tw:border-b tw:border-[#dbe6f5] tw:bg-white tw:px-5 tw:py-3 tw:md:px-6"
    >
      <ul className="tw:mx-auto tw:flex tw:max-w-victory tw:gap-1 tw:overflow-x-auto tw:py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {preschoolRoutes.map((route) => (
          <li key={route.href} className="tw:shrink-0">
            <SiteLink
              href={route.href}
              className="tw:inline-flex tw:min-h-11 tw:items-center tw:rounded-full tw:px-3 tw:text-sm tw:font-medium tw:text-victory-blue tw:no-underline tw:hover:bg-victory-mist tw:hover:text-victory-ink"
            >
              {route.label}
            </SiteLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
