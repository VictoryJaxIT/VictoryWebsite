# Generated content: edit the source of the change

These JSON files are data, so they cannot contain code comments. `npm run migrate:extract` replaces them from the completed public mirror. `npm run migration:docs` also applies migration status decisions to pages.json.

| File | Purpose | Where to edit behavior |
|---|---|---|
| pages.json | Captured page content trees and route metadata | Page composition in features/; import rules in tools/site-mirror/migration/extract.mjs |
| assets.json | Source URL to local asset mapping | Asset capture in tools/site-mirror/mirror.mts; copying/mapping in migration/extract.mjs |
| site.json | Shared provider destinations | Extraction in migration/extract.mjs; runtime lookup in lib/content/site.ts |
| unsupported.json | Public features needing review | Detection in migration/extract.mjs; documented status in migration/document.mjs |

Coordinate snapshot changes with the other developer. Do not add comments to JSON or hand-edit a generated file without accounting for the next reimport. Shared content contracts live in types/content.ts; shared rendering lives in components/content/ContentNode/.
