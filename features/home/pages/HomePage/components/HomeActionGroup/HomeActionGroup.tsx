/** @edit-guide Consistent homepage action cluster: one gold primary button, compact secondary actions and optional supporting links. Keep it directly after its related copy. */
import { HomeAction } from "../HomeAction";
import { SiteLink } from "@/components/navigation/SiteLink";

type Action = { label: string; href: string };
export function HomeActionGroup({
  primary,
  secondary = [],
  supporting = [],
}: {
  primary: Action;
  secondary?: readonly Action[];
  supporting?: readonly Action[];
}) {
  return (
    <div>
      <div className="tw:flex tw:flex-wrap tw:items-center tw:gap-x-5 tw:gap-y-2">
        <HomeAction href={primary.href}>{primary.label}</HomeAction>
        {secondary.map((link) => (
          <HomeAction key={link.href} href={link.href} secondary compact>
            {link.label}
          </HomeAction>
        ))}
      </div>
      {supporting.length > 0 && (
        <div className="tw:mt-2 tw:flex tw:flex-wrap tw:gap-x-5">
          {supporting.map((link) => (
            <SiteLink
              key={link.href}
              href={link.href}
              className="tw:inline-flex tw:min-h-11 tw:items-center tw:text-sm tw:font-medium tw:text-victory-blue tw:underline tw:underline-offset-4 tw:hover:text-victory-ink"
            >
              {link.label}
            </SiteLink>
          ))}
        </div>
      )}
    </div>
  );
}
