# Component conventions

Every reusable React component owns a folder, its implementation, and a small named-export `index.ts`. Colocate its styles, future tests and component-only helpers in that folder.

This root directory contains cross-feature UI. Section-specific pages and components belong in [features/](../features/README.md), grouped by the public navigation. Do not put page-specific components here simply because they are React components.

```text
components/
  content/       # Reusable page composition and content rendering
  layout/        # Shared page chrome: header, footer, sticky behavior
  media/         # Images and audio
  navigation/    # Desktop/mobile menus and link handling
```

Example: `components/layout/Header/Header.tsx`, `Header.css`, `index.ts`. Import it as `@/components/layout/Header`. Do not add a global components barrel; import the specific component folder to keep dependencies and client boundaries clear.

- Keep one named React component per implementation file. Next's required `page.tsx`, `layout.tsx` and `not-found.tsx` stay in `app/`.
- Add `"use client"` only to components that need browser state or events. Keep static composition on the server.
- Shared navigation belongs in `config/navigation.ts`; content types in `types/content.ts`; snapshot access in `lib/content/`.
- Migration components retain original CSS class names needed by our generated visual declarations. Their colocated styles are imported in a deliberate order by `styles/index.css`. Use colocated CSS Modules for new independent components unless they need the migration classes.
- Generated JSON and visual styles live in clearly marked `content/generated/` and `styles/generated/`. Do not mix them with hand-authored components or edit them casually; an import can overwrite them.
- Extend existing components before duplicating markup. Keep features in their own folders so two developers can work with minimal overlap.

See [the project map](../docs/architecture/project-structure.md) for the complete layout and migration workflow.
