/**
 * @edit-guide
 * Desktop menu rendering. Edit shared labels and destinations in config/navigation.ts; edit dropdown markup here and Tailwind styling here.
 */
import { SiteLink } from "@/components/navigation/SiteLink";
import { navigation } from "@/config/navigation";
export function Navigation() {
  return (
    <nav
      aria-label="Main navigation"
      className="desktop-navigation tw:hidden tw:min-[1025px]:block tw:flex-1 tw:font-body tw:text-[14px] tw:min-[1201px]:text-[16px] tw:text-white tw:[&_a]:text-inherit tw:[&_a]:no-underline"
    >
      <ul className="tw:flex tw:list-none tw:p-0 tw:m-0 tw:items-center tw:justify-end tw:whitespace-nowrap">
        {navigation.map((item) => (
          <li
            key={item.label}
            className="tw:px-[7px] tw:min-[1201px]:px-[13px] tw:border-r tw:border-solid tw:border-white tw:border-y-0 tw:border-l-0 tw:last:border-0 tw:min-[1201px]:last:pr-0"
          >
            {item.children ? (
              <details className="dropdown tw:relative">
                <summary className="tw:list-none tw:[&::-webkit-details-marker]:hidden">
                  {item.label}
                  <span aria-hidden="true"> ▾</span>
                </summary>
                <ul className="tw:absolute tw:top-[30px] tw:right-0 tw:bg-white tw:text-victory-blue tw:py-[14px] tw:px-0 tw:list-none tw:min-w-[235px] tw:shadow-[0_6px_20px_#0002] tw:rounded-[10px]">
                  {item.children.map((child) => (
                    <li key={child.label}>
                      <SiteLink
                        className="tw:block tw:px-5 tw:py-[9px] tw:hover:bg-[#f2f2f2]"
                        href={child.href}
                      >
                        {child.label}
                      </SiteLink>
                    </li>
                  ))}
                </ul>
              </details>
            ) : (
              <SiteLink href={item.href!}>{item.label}</SiteLink>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
