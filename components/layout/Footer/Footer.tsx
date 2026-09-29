/**
 * @edit-guide
 * Site-wide footer contact, navigation and map. Layout is Tailwind in this TSX file;
 * provider URLs come from lib/content/site.ts. Keep contact info aligned with VisitSection.
 */
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { SiteLink } from "@/components/navigation/SiteLink";
import { logoSrc, siteLinks } from "@/lib/content/site";

const footerLink =
  "tw:inline-flex tw:min-h-11 tw:items-center tw:text-white tw:no-underline tw:underline-offset-4 tw:hover:text-victory-gold tw:hover:underline";
const quickLinks = [
  ["Plan Your Visit", "/start/"],
  ["Worship Online", "/worship/"],
  ["Calendar & Events", "/calendar/"],
  ["About Us", "/about/"],
  ["Contact Us", "/contact/"],
  ["Victory Preschool", "https://www.victorypreschool.org/"],
] as const;

export function Footer() {
  return (
    <footer className="site-footer tw:bg-victory-ink tw:px-5 tw:pt-10 tw:pb-6 tw:text-base tw:text-white tw:md:px-6 tw:md:pt-16">
      <div className="tw:mx-auto tw:max-w-victory">
        <div className="tw:grid tw:gap-9 tw:md:grid-cols-2 tw:lg:grid-cols-[1.15fr_0.85fr_1.2fr] tw:lg:gap-12">
          <div>
            <SiteLink
              href="/"
              className="tw:mb-6 tw:block tw:w-full tw:max-w-[320px]"
            >
              <ResponsiveImage
                src={logoSrc}
                alt="Victory Lutheran Church & Preschool"
                width={580}
                height={105}
              />
            </SiteLink>
            <address className="tw:grid tw:not-italic">
              <a className={footerLink} href={siteLinks.map}>
                4651 Kernan Blvd S<br />
                Jacksonville, FL 32224
              </a>
              <a className={footerLink} href="tel:9046428900">
                (904) 642-8900
              </a>
              <a
                className={footerLink + " tw:break-all"}
                href="mailto:office@victorylutheran.org"
              >
                office@victorylutheran.org
              </a>
              <span className="tw:mt-2 tw:text-sm tw:text-white/75">
                Office: Monday&ndash;Friday, 9am&ndash;3pm
              </span>
            </address>
            <nav
              aria-label="Social media"
              className="tw:mt-4 tw:flex tw:flex-wrap tw:gap-x-5 tw:text-sm"
            >
              {siteLinks.social.map((link) => (
                <a className={footerLink} href={link.href} key={link.label}>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
          <nav aria-label="Footer navigation">
            <h2 className="tw:mb-4 tw:text-2xl tw:leading-tight tw:text-white">
              Explore Victory
            </h2>
            <ul
              role="list"
              className="tw:m-0 tw:grid tw:list-none tw:grid-cols-2 tw:gap-x-4 tw:p-0 tw:md:grid-cols-1"
            >
              {quickLinks.map(([label, href]) => (
                <li key={href}>
                  <SiteLink className={footerLink} href={href}>
                    {label}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="tw:min-w-0 tw:md:col-span-2 tw:lg:col-span-1">
            <h2 className="tw:mb-4 tw:text-2xl tw:leading-tight tw:text-white">
              Find Us
            </h2>
            <iframe
              className="tw:block tw:h-[200px] tw:w-full tw:rounded-2xl tw:bg-white/10"
              src={siteLinks.mapEmbed}
              title="Victory Lutheran Church location"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a
              className={footerLink + " tw:mt-2 tw:text-sm"}
              href={siteLinks.map}
            >
              Get Directions{" "}
              <span className="tw:ml-2" aria-hidden="true">
                &rarr;
              </span>
            </a>
          </div>
        </div>
        <div className="tw:mt-8 tw:flex tw:flex-col tw:gap-3 tw:border-0 tw:border-t tw:border-solid tw:border-white/20 tw:pt-5 tw:text-sm tw:md:mt-12 tw:md:flex-row tw:md:items-center tw:md:justify-between">
          <p className="tw:m-0 tw:text-white/75">
            &copy; {new Date().getFullYear()} Victory Lutheran Church and
            Preschool. All rights reserved.
          </p>
          <SiteLink className={footerLink} href="/privacy/">
            Privacy Policy
          </SiteLink>
        </div>
      </div>
    </footer>
  );
}
