# Website features

Use the [developer index](../docs/README.md) for all section owners and common editing tasks.

Features follow the public navigation: `new-here`, `next-steps`, `worship`, `connect-grow`, `calendar-events`, and `about`. `home` and `resources` own the remaining standalone pages. `admin` owns the sign-in-only staff dashboard at `/admin`.

Each feature owns its page composition and section-specific components. The same worship page linked from two menus has one owner: `worship`. Preschool remains an external website. News/event archives belong to `calendar-events`; youth articles belong to `connect-grow`; sermon and worship-series archives belong to `worship`.

```text
features/about/
  README.md
  pages/
    StaffPage/
      StaffPage.tsx
      index.ts
      components/              # Add when page-specific components are needed
        StaffCard/
          StaffCard.tsx
          StaffCard.module.css
          index.ts
  components/                  # Add for components shared across About pages
```

The StaffCard above illustrates where future extracted UI belongs; the baseline staff content currently uses the shared migration renderer. Do not create unused placeholder components. Every new component owns its folder, including nested components.

Dependencies flow from `app/` to `features/` to shared `components/` and `lib/`. Shared components must not import feature pages. Features should not reach into another feature's private page components. Promote genuinely shared UI to the root component domains.

The captured JSON remains in `content/generated/`, accessed through `lib/content/`. Feature pages are hand-authored entry points for gradually replacing the generic renderer with dedicated section components. The migration extractor does not rewrite route or feature files. Add explicit routes and feature pages when importing newly discovered URLs; validation checks route coverage.

See the complete [route ownership map](../docs/architecture/route-map.md).
