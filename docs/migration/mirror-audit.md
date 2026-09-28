# Public mirror audit — 2026-09-28

The live discovery refresh and follow-up capture completed with **48 HTML URL variants, 47 local routes, 45 distinct production destinations and 819 resource URLs**. The initial baseline had 47 HTML variants, 46 routes and 806 resource URLs.

## Gaps found and captured

- **One public archive page:** `/author/admin/page/2/`, linked through a document-level `rel="next"` link. Its three youth article destinations were already migrated. This is a public author archive, not an admin endpoint. It now has an explicit route and a dedicated `features/calendar-events/pages/AuthorArchivePageTwo/` component folder.
- **Four image URLs:** one high-resolution logo and three sermon thumbnail variants, previously missed because their URLs used escaped slashes in embedded data. All returned HTTP 200 and are captured locally.
- **Eight direct MP3 URLs:** also exposed in escaped data. All returned HTTP 200; byte deduplication maps them to the already-captured sermon audio, avoiding duplicate media files.

The crawler now follows document-level next/previous links, recognizes escaped literal asset URLs, and captures same-domain public iframe references. External providers remain integrations. A follow-up scan of the 48 captured HTML records found no remaining uncaptured same-domain literal image/document/audio/font, iframe, data-background or document-pagination references within that scan's scope. See [reference coverage evidence](validation/reference-coverage.json).

Re-extraction left all 46 previously migrated page models unchanged and added the new archive page. The generated inventory now reports **43 MIGRATED, 3 PARTIAL and 1 MANUAL REVIEW**. Existing form, scroll-effect and cutover limitations remain in [issues.md](issues.md).

## Remaining source failures

The same nine requests fail across two distinct production paths: the missing Exactly What I Need Open Graph image and eight cache-key variants of the Seriously Simple Podcasting stylesheet. No captured public HTML page failed. No new failures were introduced by the additional discovery.

## Organization and editing comments

Every one of the 47 imported routes delegates to a page component in its owning feature folder. The organization audit checks those route mappings, matching component folder names, public exports and editing-guide comments. It currently checks **203 hand-authored code files**, all with `@edit-guide` callouts. Shared header/footer and content-renderer boundaries have additional section comments.

Generated CSS includes a generator notice. JSON stays valid and comment-free, with editing guidance in [content/generated/README.md](../../content/generated/README.md). Framework-managed files and copied public assets retain their generated/source contents.

```sh
npm run mirror -- --refresh-pages
npm run check:organization
```

## Audit scope

The quick refresh fetched live HTML, robots, sitemaps and CSS, then fetched newly discovered resources and retried failures. Existing successful image, document and audio captures were reused. This checks discovery coverage but does not compare changed bytes at an unchanged cached media URL; `npm run mirror -- --refresh` performs a full resource refresh.

Private forms, credentials, plugin APIs, unlinked pages and JavaScript-only content remain outside this public discovery check. This is not a claim that inaccessible backend features or every possible URL have been reproduced. No external service was recursively crawled or submitted to.
