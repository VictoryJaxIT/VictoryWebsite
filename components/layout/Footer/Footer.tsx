/**
 * @edit-guide
 * Site-wide contact details, quicklinks and map assembly. Edit footer copy/quicklinks here; provider URLs come from lib/content/site.ts; appearance lives in Footer.css.
 */
import { ResponsiveImage } from "@/components/media/ResponsiveImage";
import { SiteLink } from "@/components/navigation/SiteLink";
import { logoSrc, siteLinks } from "@/lib/content/site";
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <SiteLink href="/">
            <ResponsiveImage
              src={logoSrc}
              alt="Victory Lutheran Church & Preschool"
              width={580}
              height={105}
            />
          </SiteLink>
          {/* EDIT: public address, office contact details and hours. */}
          <address>
            <a href={siteLinks.map}>
              4651 Kernan Blvd S,
              <br /> Jacksonville, FL 32224
            </a>
            <a href="tel:9046428900">(904) 642-8900</a>
            <a href="mailto:office@victorylutheran.org">
              office@victorylutheran.org
            </a>
            <span>M – F from 9 am to 3 pm</span>
          </address>
          <div className="social-links">
            {siteLinks.social.map((l) => (
              <a href={l.href} key={l.label}>
                {l.label}
              </a>
            ))}
          </div>
        </div>
        <div>
          {/* EDIT: footer-only links; primary menus live in config/navigation.ts. */}
          <h2>Quicklinks</h2>
          <ul>
            {[
              ["Start Here", "/start/"],
              ["Contact Us", "/contact/"],
              ["Calendar and Events", "/calendar/"],
              ["About Us", "/about/"],
              ["Victory Preschool", "https://www.victorypreschool.org/"],
            ].map(([label, href]) => (
              <li key={href}>
                <SiteLink href={href}>{label}</SiteLink>
              </li>
            ))}
          </ul>
        </div>
        <div className="footer-map">
          <iframe
            src={siteLinks.mapEmbed}
            title="Victory Lutheran Church location"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <p>
            © {new Date().getFullYear()} Victory Lutheran Church and Preschool |
            All Rights Reserved
          </p>
          <SiteLink href="/privacy/">Privacy Policy</SiteLink>
        </div>
      </div>
    </footer>
  );
}
