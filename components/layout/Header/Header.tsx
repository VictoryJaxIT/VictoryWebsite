/**
 * @edit-guide
 * Site-wide announcement, logo, utility links and navigation assembly. Edit announcement copy here; menu items live in config/navigation.ts; appearance lives in Header.css.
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
      <a href="#content" className="skip-link">
        Skip to content
      </a>
      {/* EDIT: site-wide announcement text and destination. */}
      <div className="announcement">
        Victory’s Trunk or Treat is October 24!{" "}
        <SiteLink href="/trunk-or-treat-2026/">See Details →</SiteLink>
      </div>
      <StickyHeader>
        <div className="header-inner">
          <div className="utility-row">
            <div className="social-links">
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
            <div className="utility-links">
              <a href="https://victorypreschool.org/">Victory Preschool</a>
              <a href={siteLinks.giving}>Give</a>
            </div>
          </div>
          {/* Menu items are shared through config/navigation.ts. */}
          <div className="navigation-row">
            <SiteLink href="/" className="brand">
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
