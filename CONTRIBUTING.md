# Working on Victory together

Read [AGENTS.md](AGENTS.md), the [project map](docs/architecture/project-structure.md), and the [migration issues](docs/migration/issues.md) before making changes. This baseline preserves the existing public website.

Feature ownership and the complete URL mapping are documented in [features/README.md](features/README.md) and the [route map](docs/architecture/route-map.md).

## Where code belongs

| Kind of code                                          | Location                                  |
| ----------------------------------------------------- | ----------------------------------------- |
| Next.js route, layout, metadata and error conventions | `app/`                                    |
| Reusable UI                                           | `components/<domain>/<ComponentName>/`    |
| Component-only styles and helpers                     | Inside that component's folder            |
| Shared non-UI logic                                   | `lib/<domain>/`                           |
| Shared TypeScript contracts                           | `types/`                                  |
| Static application settings                           | `config/`                                 |
| Global tokens and base styles                         | `styles/globals.css`                      |
| Generated migration content and reference styles      | `content/generated/`, `styles/generated/` |
| Migration tools                                       | `tools/site-mirror/`, grouped by purpose  |
| Architecture and migration documentation              | `docs/architecture/`, `docs/migration/`   |

Every reusable component gets its own folder, even if it starts small:

```text
components/<domain>/ExampleCard/
  ExampleCard.tsx
  ExampleCard.module.css   # Optional: complex or specialized styles
  index.ts                # Named public export
```

Import through `@/components/<domain>/ExampleCard`. Keep private helpers in the component folder; promote them to a domain folder under `lib/` only when shared. Place future component tests alongside the component. New nested components also get their own folder. Next.js special files retain their required names and locations.

Match the production church design. Church pages render the captured markup and the generated reference layout stylesheet; correct them in `styles/baseline.css` or the owning component's CSS rather than restyling them. Preschool pages use the shared components in `features/preschool/components` plus `styles/preschool.css`, never `tw:` utilities. Keep CSS Modules for complex animations and specialized selectors. Follow the [README styling conventions](README.md#styling-conventions-match-the-production-site).

`styles/index.css` documents the cascade: global defaults, component CSS, generated fonts and reference layout, then `styles/baseline.css` and `styles/preschool.css`. Keep the captured selector hooks intact. Share design tokens from `styles/globals.css` and avoid conflicting declarations on the same element. Tailwind is retained for the homepage slideshow utilities. Keep server components as the default and add client boundaries only for browser interaction.

## Avoiding overlapping changes

Follow the [README branch workflow](README.md#daily-git-workflow): Brendan works on `brendan`, Jarrett on `jarrett`. Pull and push your own remote branch, merge reviewed updates from `origin/main` into it, and open a pull request back to `main`. Verify the current branch before committing; do not push development work directly to `main`.

Coordinate edits to shared navigation, global styles, content types and generated snapshots before starting. Keep each change focused on its component or feature. Do not combine content reimports with unrelated component changes; extraction replaces generated JSON and CSS. Change the extractor when correcting an import rule, then regenerate and review its output.

Use the checked-in lockfile with `npm ci`. The editor and Prettier settings provide two-space indentation, UTF-8 and consistent line endings across development machines. Generated captures and reference data are excluded from formatting.

## Before handing work to another developer

```sh
npm run format
npm run format:check
npm run lint
npm run build
npm run check:organization
```

For content or navigation changes, also run the relevant [browser and content checks](docs/migration/validation.md). Describe what changed, verification results and any remaining limitations in the handoff. Never submit real forms or donations during validation.

Update the project map when adding a new domain or changing folder ownership. Keep component implementation details in their folders and public design decisions in architecture documentation.

Each hand-authored code file starts with an `@edit-guide` comment explaining its purpose and where changes belong. Keep that comment accurate when moving or changing the file. Use section comments for important boundaries, not narration of every line. Generated CSS names its generator; JSON cannot contain comments, so generated data has a companion README. Framework-managed files such as `next-env.d.ts` retain their own generated notices.

## Section-specific components

Use `features/<section>/pages/<PageName>/` for page composition, with page-only children under `components/<ComponentName>/` inside that page folder. Components shared only within one navigation section belong under `features/<section>/components/<ComponentName>/`. Root `components/` is for cross-feature UI. Route adapters stay thin; metadata and URL conventions belong in `app/`.
