/** @edit-guide Versioned browser-only page edits. These never modify source files or the public renderer. */
export type ElementKind = "text" | "image" | "link" | "section";
export type Target = {
  key: string;
  baseline: string;
  kind: ElementKind;
  label: string;
  text: string;
  href: string;
  src: string;
  alt: string;
};
export type Edit = {
  baseline: string;
  text?: string;
  href?: string;
  src?: string;
  alt?: string;
  crop?: string;
  hidden?: boolean;
  position?: number;
};
export type AddedSection = {
  id: string;
  heading: string;
  text: string;
  buttonLabel: string;
  href: string;
  tone: "white" | "mist";
};
export type PageEdits = {
  additions?: AddedSection[];
  title?: string;
  edits: Record<string, Edit>;
};
export type SiteCopy = { version: 1; pages: Record<string, PageEdits> };
export type Saved = {
  draft: SiteCopy;
  published: SiteCopy;
  history: SiteCopy[];
};
export const emptyCopy = (): SiteCopy => ({ version: 1, pages: {} });
export const storageKey = "victory-page-editor-pilot-v1";
export function safeLink(value: string) {
  if (/^[\s\S]*[<>\\\s]/.test(value)) return false;
  if (/^\/(?!\/)/.test(value) || /^#[\w-]+$/.test(value)) return true;
  if (/^(mailto:[^@]+@[^@]+|tel:\+?[\d()-]+)$/.test(value)) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}
export function safeImage(value: string) {
  return (
    /^\/assets\/[\w./%-]+$/.test(value) ||
    (value.length <= 1_000_100 &&
      /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/.test(value))
  );
}
export function parseCopy(value: unknown): SiteCopy | null {
  if (!value || typeof value !== "object") return null;
  const obj = value as SiteCopy;
  if (
    obj.version !== 1 ||
    !obj.pages ||
    typeof obj.pages !== "object" ||
    Array.isArray(obj.pages) ||
    Object.keys(obj.pages).length > 100
  )
    return null;
  for (const [route, page] of Object.entries(obj.pages)) {
    if (
      !/^\/(?:[\w/-]*)$/.test(route) ||
      !page ||
      typeof page !== "object" ||
      !page.edits ||
      typeof page.edits !== "object" ||
      Array.isArray(page.edits)
    )
      return null;
    if (page.additions !== undefined) {
      if (!Array.isArray(page.additions) || page.additions.length > 20)
        return null;
      const ids = new Set<string>();
      for (const a of page.additions) {
        if (
          !a ||
          typeof a !== "object" ||
          typeof a.id !== "string" ||
          !/^[\w-]+$/.test(a.id) ||
          ids.has(a.id) ||
          typeof a.heading !== "string" ||
          !a.heading.trim() ||
          a.heading.length > 200 ||
          typeof a.text !== "string" ||
          a.text.length > 10000 ||
          typeof a.buttonLabel !== "string" ||
          a.buttonLabel.length > 100 ||
          typeof a.href !== "string" ||
          (a.href !== "" && !safeLink(a.href)) ||
          (a.buttonLabel !== "" && !safeLink(a.href)) ||
          !["white", "mist"].includes(a.tone)
        )
          return null;
        ids.add(a.id);
      }
    }
    if (
      page.title !== undefined &&
      (typeof page.title !== "string" || page.title.length > 200)
    )
      return null;
    if (Object.keys(page.edits).length > 500) return null;
    for (const [key, edit] of Object.entries(page.edits)) {
      if (
        !/^(?:main|header|footer)(?:>\d+)*$/.test(key) ||
        !edit ||
        typeof edit !== "object" ||
        typeof edit.baseline !== "string" ||
        edit.baseline.length > 100000
      )
        return null;
      if (
        Object.keys(edit).some(
          (k) =>
            ![
              "baseline",
              "text",
              "href",
              "src",
              "alt",
              "crop",
              "hidden",
              "position",
            ].includes(k),
        )
      )
        return null;
      if (
        edit.text !== undefined &&
        (typeof edit.text !== "string" || edit.text.length > 10000)
      )
        return null;
      if (
        edit.href !== undefined &&
        (typeof edit.href !== "string" || !safeLink(edit.href))
      )
        return null;
      if (
        edit.src !== undefined &&
        (typeof edit.src !== "string" || !safeImage(edit.src))
      )
        return null;
      if (
        edit.alt !== undefined &&
        (typeof edit.alt !== "string" || edit.alt.length > 500)
      )
        return null;
      if (edit.src && !edit.alt?.trim()) return null;
      if (
        edit.crop !== undefined &&
        !["center", "top", "bottom", "left", "right"].includes(edit.crop)
      )
        return null;
      if (edit.hidden !== undefined && typeof edit.hidden !== "boolean")
        return null;
      if (
        edit.position !== undefined &&
        (!Number.isInteger(edit.position) ||
          edit.position < 0 ||
          edit.position > 100)
      )
        return null;
    }
  }
  return obj;
}
