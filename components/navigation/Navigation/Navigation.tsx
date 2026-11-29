/**
 * @edit-guide
 * Desktop menu rendering. Edit shared labels and destinations in config/navigation.ts; edit dropdown markup here and styling in Navigation.css.
 */
import { SiteLink } from "@/components/navigation/SiteLink";
import { navigation } from "@/config/navigation";
export function Navigation() {
  return (
    <nav aria-label="Main navigation" className="desktop-navigation">
      <ul>
        {navigation.map((item) => (
          <li key={item.label}>
            {item.children ? (
              <details className="dropdown">
                <summary>
                  {item.label}
                  <span aria-hidden="true"> ▾</span>
                </summary>
                <ul>
                  {item.children.map((child) => (
                    <li key={child.label}>
                      <SiteLink href={child.href}>{child.label}</SiteLink>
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
