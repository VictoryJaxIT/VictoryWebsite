/**
 * @edit-guide
 * Site-wide footer contact, social links and directions. Layout is Tailwind in this TSX file;
 * provider URLs come from lib/content/site.ts. Keep contact info aligned with VisitSection.
 */
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { SiteLink } from "@/components/navigation/SiteLink";
import { logoSrc, siteLinks } from "@/lib/content/site";

const footerLink =
  "tw:inline-flex tw:min-h-11 tw:items-center tw:text-white tw:no-underline tw:underline-offset-4 tw:hover:text-victory-gold tw:hover:underline";

export function Footer() {
  return (
    <footer className="site-footer tw:bg-victory-ink tw:px-5 tw:pt-10 tw:pb-6 tw:text-base tw:text-white tw:md:px-6">
      <div className="tw:mx-auto tw:max-w-victory">
        <div className="tw:grid tw:items-start tw:gap-8 tw:lg:grid-cols-[0.8fr_1.6fr] tw:lg:gap-12">
          <div>
            <SiteLink href="/" className="tw:block tw:w-full tw:max-w-[280px]">
              <ResponsiveImage
                src={logoSrc}
                alt="Victory Lutheran Church & Preschool"
                width={580}
                height={105}
              />
            </SiteLink>

            <nav
              aria-label="Social media"
              className="tw:mt-3 tw:flex tw:flex-wrap tw:gap-x-5 tw:text-sm"
            >
              {siteLinks.social.map((link) => (
                <a className={footerLink} href={link.href} key={link.label}>
                  {link.label}
                </a>
              ))}
            </nav>
            <p className="tw:mt-2 tw:mb-0 tw:text-sm tw:leading-relaxed tw:text-white/75">
              Office: Monday&ndash;Friday
              <br />
              9am&ndash;3pm
            </p>
          </div>
          <section aria-labelledby="footer-visit-title" className="tw:min-w-0">
            <h2
              id="footer-visit-title"
              className="tw:mb-4 tw:text-2xl tw:leading-tight tw:text-white"
            >
              Visit Victory
            </h2>
            <div className="tw:grid tw:items-start tw:gap-5 tw:sm:grid-cols-2 tw:sm:gap-6">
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
              </address>
              <div className="tw:min-w-0">
                <iframe
                  className="tw:block tw:h-[180px] tw:w-full tw:rounded-2xl tw:bg-white/10"
                  src={siteLinks.mapEmbed}
                  title="Victory Lutheran Church location"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a className={footerLink + " tw:text-sm"} href={siteLinks.map}>
                  Get Directions{" "}
                  <span className="tw:ml-2" aria-hidden="true">
                    &rarr;
                  </span>
                </a>
              </div>
            </div>
          </section>
        </div>
        <div className="tw:mt-5 tw:flex tw:flex-col tw:gap-3 tw:border-0 tw:border-t tw:border-solid tw:border-white/20 tw:pt-3 tw:text-sm tw:md:flex-row tw:md:items-center tw:md:justify-between">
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
