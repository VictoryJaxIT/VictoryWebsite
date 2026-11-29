/**
 * @edit-guide
 * Site-wide logo, utility links and navigation assembly. Menu items live in config/navigation.ts; presentation uses Tailwind classes below.
 */
import { Navigation } from "@/components/navigation/Navigation";
import { MobileNavigation } from "@/components/navigation/MobileNavigation";
import { SiteLink } from "@/components/navigation/SiteLink";
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { logoSrc, siteLinks } from "@/lib/content/site";
import { StickyHeader } from "@/components/layout/StickyHeader";
export function Header() {
  return (
    <>
      <a
        href="#content"
        className="skip-link tw:fixed tw:top-[-100px] tw:left-3 tw:p-3 tw:bg-white tw:z-[1000] tw:focus:top-3"
      >
        Skip to content
      </a>
      <StickyHeader>
        <div className="header-inner tw:max-w-[1140px] tw:m-auto tw:px-4 tw:py-[10px] tw:md:px-6 tw:md:pt-3 tw:md:pb-5 tw:min-[1201px]:px-0 tw:min-[1201px]:pt-[15px] tw:min-[1201px]:pb-7 tw:group-data-[scrolled=true]/header:py-3">
          <div className="utility-row tw:flex tw:items-center tw:justify-between tw:mb-[6px] tw:text-[11px] tw:md:mb-[10px] tw:md:text-[16px] tw:group-data-[scrolled=true]/header:hidden">
            <div className="social-links tw:flex tw:items-center tw:gap-[15px] tw:md:gap-[25px] tw:[&_a]:text-inherit tw:[&_a]:no-underline">
              {siteLinks.social.map((link) => (
                <a key={link.label} href={link.href} aria-label={link.label}>
                  {link.label === "Facebook"
                    ? "f"
                    : link.label === "Instagram"
                      ? "◎"
                      : "▶"}
                </a>
              ))}
            </div>
            <div className="utility-links tw:flex tw:gap-2 tw:md:gap-4 tw:[&_a]:border tw:[&_a]:border-solid tw:[&_a]:border-white tw:[&_a]:rounded-[30px] tw:[&_a]:uppercase tw:[&_a]:px-2 tw:md:[&_a]:px-3 tw:[&_a]:leading-[20px] tw:md:[&_a]:leading-6 tw:[&_a]:text-white tw:[&_a]:no-underline">
              <a href="https://victorypreschool.org/">Victory Preschool</a>
              <a href={siteLinks.giving}>Give</a>
            </div>
          </div>
          {/* Menu items are shared through config/navigation.ts. */}
          <div className="navigation-row tw:flex tw:items-center tw:gap-[10px] tw:md:gap-5 tw:min-[1201px]:gap-9">
            <SiteLink
              href="/"
              className="brand tw:block tw:shrink-0 tw:grow-0 tw:basis-[240px] tw:w-[240px] tw:md:basis-[300px] tw:md:w-[300px] tw:min-[1025px]:basis-[280px] tw:min-[1025px]:w-[280px] tw:min-[1201px]:basis-[345px] tw:min-[1201px]:w-[345px] tw:group-data-[scrolled=true]/header:basis-[240px] tw:group-data-[scrolled=true]/header:w-[240px] tw:[&_img]:block tw:[&_img]:w-full"
            >
              <ResponsiveImage
                src={logoSrc}
                alt="Victory Lutheran Church & Preschool"
                width={580}
                height={105}
                priority
              />
            </SiteLink>
            <Navigation />
            <MobileNavigation />
          </div>
        </div>
      </StickyHeader>
    </>
  );
}
