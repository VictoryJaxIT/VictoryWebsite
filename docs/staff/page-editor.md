# Website editor workspace (local pilot)

Open `/edit-website` in the VictoryWebsite checkout on Development. Choose Pages & site details or Homepage slideshow. No WordPress integration is used.

## Simple editing flow

1. Select a page and Desktop or Mobile.
2. Click text, a photo or a link in the preview. Alternatively choose it from the item list. Edit the fields in the panel.
3. Preview, then Publish test website. Public pages do not change.
4. Use History & backup to undo/redo drafts, restore a previous publication, or export/import a JSON draft (including uploaded photos).

Existing headings, paragraphs, supported lists, photos, links and contact details are editable. Header/footer overrides are shared across page previews. Slideshow settings use the existing dedicated editor. Page sections can be hidden and reordered within their original containers. Add a section provides an approved text/button template at the bottom of the page. Arbitrary HTML, JavaScript, CSS, new public routes, interactive form logic and third-party embed internals are not editable.

Photo uploads accept JPEG/PNG/WebP up to 750 KB. Provide a photo description and choose a crop preset. Unsupported or unsafe links and invalid imported data are rejected before publication. The editor blocks navigation and form submission inside its preview. This does not change external providers or their data.

## Persistence and limitations

Page edits are stored under `victory-page-editor-pilot-v1`; slideshow test copies retain their separate existing key. Page drafts auto-save locally, with up to three published snapshots and in-memory undo/redo. Storage failures are reported without claiming a save succeeded. Browser storage limits apply; export drafts before changing browsers or clearing site data. A malformed stored document is ignored rather than rendered.

This is a visual editing prototype, NOT a shared production CMS. Publishing affects only the preview in this browser/origin. No staff authentication, shared storage, cross-device synchronization, server backups or live website publishing is implemented. The public homepage remains source-controlled and never reads these browser stores.

DOM paths identify existing preview elements; each override records the source text/image/link signature. After a Git layout/content change, mismatched or missing targets are flagged and skipped. Review/reset affected edits rather than applying them blindly. This protects against silent misapplication but is not a guarantee of automatic migration across redesigns. Stable component-owned content IDs, authenticated durable storage, media storage, concurrency controls and explicit schema migrations are required before real shared publishing. Do not use this prototype as the sole record of staff content.

## Developer map

- `features/editor/components/WebsiteEditor/`: workspace, drafts and history.
- `PageCanvas/`: same-origin preview with click selection.
- `PreviewReady/`: hydration signal; never reads editor data on public pages.
- `SectionComposer/`: approved new-section form.
- `features/editor/lib/model.ts`: versioned data contract and import validation.
- `features/editor/lib/preview.ts`: preview-only rendering and conflict detection.
- `tools/staff/check-pages.mjs`: page editing regression checks.

The existing server-side `VICTORY_SLIDESHOW_PILOT_ENABLED=true` switch gates the entire workspace in production. Set only on the private Netlify development project, with Production context and Builds + Functions scopes, after deployment is authorized. This switch is not authentication. See [pilot configuration](slideshow-pilot.md).

Run lint, TypeScript, build, `node tools/staff/check-pages.mjs` and `node tools/staff/check-editor.mjs` against the local server (set SITE_URL and BROWSER_EXECUTABLE as needed). Nothing has been deployed or connected to shared publishing.
