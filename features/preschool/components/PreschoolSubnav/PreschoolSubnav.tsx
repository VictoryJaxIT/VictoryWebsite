/**
 * @edit-guide
 * Preschool section navigation shown beneath every preschool banner. Destinations live in
 * features/preschool/config/program.ts; appearance in styles/preschool.css.
 */
"use client";

import { usePathname } from "next/navigation";
import { SiteLink } from "@/components/navigation/SiteLink";
import { preschoolRoutes } from "../../config/program";

export function PreschoolSubnav() {
  const pathname = usePathname();
  const current = pathname?.replace(/\/+$/, "") || "/";
  function link(route: { label: string; href: string }) {
    return (
      <SiteLink
        href={route.href}
        aria-current={
          current === route.href.replace(/\/$/, "") ? "page" : undefined
        }
      >
        {route.label}
      </SiteLink>
    );
  }

  return (
    <nav
      aria-label="Preschool pages"
      className="preschool-subnav"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          event.currentTarget
            .querySelector("details[open]")
            ?.removeAttribute("open");
        }
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        const menu =
          event.currentTarget.querySelector<HTMLDetailsElement>(
            "details[open]",
          );
        if (menu) {
          menu.open = false;
          menu.querySelector("summary")?.focus();
        }
      }}
    >
      <ul>
        {preschoolRoutes.map((route) => (
          <li key={route.label}>
            {"children" in route ? (
              <details name="preschool-menu">
                <summary>{route.label}</summary>
                <ul>
                  {route.children.map((child) => (
                    <li key={child.href}>{link(child)}</li>
                  ))}
                </ul>
              </details>
            ) : (
              link(route)
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
