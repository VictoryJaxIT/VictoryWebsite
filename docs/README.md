# Developer start here

Read [AGENTS.md](../AGENTS.md) and [CONTRIBUTING.md](../CONTRIBUTING.md) first. Use this index to find the owner of a change before editing.

Code files start with `@edit-guide` comments that identify their editing location and related files. Search for that marker in VS Code to find ownership notes. `npm run check:organization` checks route coverage, component-folder naming and comment coverage. JSON configuration remains comment-free: scripts/dependencies belong in package.json, TypeScript options in tsconfig.json, and formatting options in .prettierrc.json; generated JSON is explained in content/generated/README.md.

## Find a website section

Every public page has a dedicated component folder and an explicit Next.js route. This includes detail pages and archives, not just menu landing pages.

| Section                                       | Page folders | Owner guide                                              |
| --------------------------------------------- | -----------: | -------------------------------------------------------- |
| Homepage                                      |            1 | [home](../features/home/README.md)                       |
| New? Start Here                               |            1 | [new-here](../features/new-here/README.md)               |
| Next Steps                                    |            1 | [next-steps](../features/next-steps/README.md)           |
| Worship, sermons and worship-series archives  |           19 | [worship](../features/worship/README.md)                 |
| Connect & Grow, ministries and youth articles |            9 | [connect-grow](../features/connect-grow/README.md)       |
| Calendar, events and general archives         |           10 | [calendar-events](../features/calendar-events/README.md) |
| About, beliefs, staff, contact and privacy    |            5 | [about](../features/about/README.md)                     |
| Resources                                     |            1 | [resources](../features/resources/README.md)             |
| Victory Preschool                             |           13 | [preschool](../features/preschool/README.md)             |

For an exact URL, use the [route-to-component map](architecture/route-map.md). It links directly to every route file and page implementation. External destinations such as giving remain links, not local feature pages.

## Find the code for a change

| Change                                       | Start here                                                                         |
| -------------------------------------------- | ---------------------------------------------------------------------------------- |
| One page's composition                       | `features/<section>/pages/<PageName>/<PageName>.tsx`                               |
| A component used by one page                 | `features/<section>/pages/<PageName>/components/<ComponentName>/`                  |
| A component shared within one section        | `features/<section>/components/<ComponentName>/`                                   |
| Header, footer or sticky header              | [components/layout](../components/layout/)                                         |
| Desktop or mobile navigation behavior        | [components/navigation](../components/navigation/)                                 |
| Menu labels, order or destinations           | [config/navigation.ts](../config/navigation.ts)                                    |
| Homepage slideshow, announcement or photos   | Staff dashboard at `/admin`; code in [features/admin](../features/admin/README.md) |
| Shared image or audio behavior               | [components/media](../components/media/)                                           |
| Shared content rendering and page primitives | [components/content](../components/content/)                                       |
| URL or page metadata                         | `app/(section)/<public-path>/page.tsx`                                             |
| Shared document shell                        | [app/layout.tsx](../app/layout.tsx)                                                |
| Snapshot access and common site data         | [lib/content](../lib/content/)                                                     |
| Shared content contracts                     | [types/content.ts](../types/content.ts)                                            |
| Base typography and tokens                   | [styles/globals.css](../styles/globals.css)                                        |
| Migration-specific visual adjustments        | [styles/baseline.css](../styles/baseline.css)                                      |
| Stylesheet cascade                           | [styles/index.css](../styles/index.css)                                            |
| Asset provenance                             | [content/generated/assets.json](../content/generated/assets.json)                  |
| Mirroring, extraction or validation          | [tools/site-mirror](../tools/site-mirror/README.md)                                |

Create a component folder when it has an implementation; do not add empty placeholders. Colocate its styles, private helpers and future tests. Keep one component implementation per file and expose it through the folder's `index.ts`.

## Understand the content boundary

The page components are hand-authored entry points. For this baseline, their bodies still use the shared `MigratedPage` renderer and the captured content tree. A dedicated page folder does not mean every legacy content block has already been rewritten as a bespoke component.

`content/generated/` and `styles/generated/` are generated migration output. Coordinate reimports: extraction can replace these files. Develop page-specific composition in the owning feature; keep shared rendering behavior in root `components/`. The [component map](architecture/component-map.md) explains the rendering model.

Assets live under `public/assets/victory/`; source URL mappings identify their local filenames. `mirror/` contains ignored raw production references and is not application code.

## Handoff and verification

- [Church launch handoff](migration/church-handoff.md): what Victory must supply, the blocker register and the content sign-off list.
- [Project structure](architecture/project-structure.md): complete folder layout and dependency rules.
- [Contribution guide](../CONTRIBUTING.md): formatting, review and collaboration conventions.
- [Site inventory](migration/site-inventory.md): captured pages and migration status.
- [Issue register](migration/issues.md): source failures and unresolved functionality.
- [Validation guide](migration/validation.md): checks and evidence.

When adding a page, add its feature component and route adapter, then update its feature README and the route map. When adding a feature, update this index. Before handing off, run formatting, lint, build and the relevant content/browser checks.
