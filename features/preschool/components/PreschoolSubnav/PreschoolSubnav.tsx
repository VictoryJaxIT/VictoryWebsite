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
  return (
    <nav aria-label="Preschool pages" className="preschool-subnav">
      <ul>
        {preschoolRoutes.map((route) => {
          const href = route.href.replace(/\/+$/, "") || "/";
          return (
            <li key={route.href}>
              <SiteLink
                href={route.href}
                aria-current={current === href ? "page" : undefined}
              >
                {route.label}
              </SiteLink>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
