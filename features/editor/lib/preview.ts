/** @edit-guide Apply sandboxed preview overlays only inside the editor iframe. Baseline matching prevents silently misapplying edits after code changes. */
import {
  safeImage,
  safeLink,
  type Edit,
  type PageEdits,
  type Target,
} from "./model";
export type Entry = {
  anchor?: Comment;
  node: HTMLElement;
  target: Target;
  html: string;
  style: string;
  attrs: Record<string, string | null>;
};
export function inspect(doc: Document): Entry[] {
  const entries: Entry[] = [];
  for (const area of ["header", "main", "footer"]) {
    const root = doc.querySelector(area);
    if (!root) continue;
    function walk(node: Element, key: string) {
      // Slideshow has its own editor. Form controls and embedded providers stay interactive and source-controlled.
      if (
        node.closest(
          '[aria-roledescription="carousel"],form,iframe,script,style',
        )
      )
        return;
      const tag = node.tagName.toLowerCase();
      const kind =
        tag === "img"
          ? "image"
          : tag === "a"
            ? "link"
            : tag === "section"
              ? "section"
              : /^(h[1-6]|p|summary|li|address)$/.test(tag) &&
                  !node.querySelector("p,li,a,img,input,button")
                ? "text"
                : null;
      if (kind) {
        const element = node as HTMLElement;
        const text = (element.textContent || "").trim();
        const src = node.getAttribute("src") || "";
        const href = node.getAttribute("href") || "";
        const label =
          kind === "section"
            ? node.querySelector("h1,h2,h3")?.textContent ||
              node.id ||
              "Content section"
            : kind === "image"
              ? node.getAttribute("alt") || "Photo"
              : text;
        const baseline = JSON.stringify([tag, text, src, href, node.id]);
        const target: Target = {
          key,
          baseline,
          kind,
          label: label.trim().slice(0, 90),
          text,
          href,
          src,
          alt: node.getAttribute("alt") || "",
        };
        let anchor: Comment | undefined;
        if (kind === "section") {
          anchor = doc.createComment("editor-section-position");
          element.before(anchor);
        }
        entries.push({
          anchor,
          node: element,
          target,
          html: element.innerHTML,
          style: element.getAttribute("style") || "",
          attrs: Object.fromEntries(
            ["href", "src", "srcset", "alt"].map((a) => [
              a,
              element.getAttribute(a),
            ]),
          ),
        });
        element.dataset.editorKey = key;
      }
      Array.from(node.children).forEach((child, i) =>
        walk(child, key + ">" + i),
      );
    }
    walk(root, area);
  }
  return entries;
}
export function apply(
  entries: Entry[],
  page: PageEdits | undefined,
  selecting: boolean,
): string[] {
  const warnings: string[] = [];
  const edits = page?.edits || {};
  // Restore source order before applying positions, so undo also restores layout.
  const sections = entries.filter((e) => e.target.kind === "section");
  for (const e of sections) e.anchor?.after(e.node);
  for (const e of entries) {
    const patch: Edit | undefined = edits[e.target.key];
    e.node.setAttribute("style", e.style);
    if (e.target.kind === "text" || e.target.kind === "link") {
      if (e.node.innerHTML !== e.html) e.node.innerHTML = e.html; // trusted original DOM, never imported content
    }
    for (const [attr, value] of Object.entries(e.attrs)) {
      if (value === null) e.node.removeAttribute(attr);
      else e.node.setAttribute(attr, value);
    }
    if (!patch) continue;
    if (patch.baseline !== e.target.baseline) {
      warnings.push(e.target.label);
      continue;
    }
    if (patch.text !== undefined) e.node.textContent = patch.text;
    if (patch.href !== undefined && safeLink(patch.href))
      e.node.setAttribute("href", patch.href);
    if (patch.src !== undefined && safeImage(patch.src)) {
      e.node.setAttribute("src", patch.src);
      e.node.removeAttribute("srcset");
    }
    if (patch.alt !== undefined) e.node.setAttribute("alt", patch.alt);
    if (patch.crop) e.node.style.objectPosition = patch.crop;
    if (patch.hidden) {
      e.node.style.display = selecting ? "" : "none";
      if (selecting) e.node.style.opacity = "0.35";
    }
  }
  for (const key of Object.keys(edits))
    if (!entries.some((e) => e.target.key === key))
      warnings.push("Removed element " + key);
  // Reorder only sibling sections to retain the page's structural containers.
  const parents = new Set(sections.map((e) => e.node.parentElement));
  for (const parent of parents) {
    if (!parent) continue;
    const siblings = sections.filter((e) => e.node.parentElement === parent);
    if (!siblings.some((e) => edits[e.target.key]?.position !== undefined))
      continue;
    siblings
      .sort(
        (a, b) =>
          (edits[a.target.key]?.position ?? sections.indexOf(a)) -
          (edits[b.target.key]?.position ?? sections.indexOf(b)),
      )
      .forEach((e) => parent.appendChild(e.node));
  }
  const doc = entries[0]?.node.ownerDocument;
  if (doc) {
    doc.querySelectorAll("[data-editor-added]").forEach((n) => n.remove());
    for (const section of page?.additions || []) {
      const node = doc.createElement("section");
      node.dataset.editorAdded = section.id;
      node.style.cssText = `padding:48px 24px;background:${section.tone === "mist" ? "#e8f0fc" : "white"};color:#222`;
      const inner = doc.createElement("div");
      inner.style.cssText = "max-width:1140px;margin:auto";
      const heading = doc.createElement("h2");
      heading.textContent = section.heading;
      heading.style.cssText = "font-size:36px;margin-bottom:20px";
      const body = doc.createElement("p");
      body.textContent = section.text;
      body.style.cssText = "white-space:pre-line;font-size:18px";
      inner.append(heading, body);
      if (section.buttonLabel && safeLink(section.href)) {
        const link = doc.createElement("a");
        link.textContent = section.buttonLabel;
        link.href = section.href;
        link.style.cssText =
          "display:inline-block;background:#ffc45c;color:#143a4c;border-radius:32px;padding:12px 22px;margin-top:20px";
        inner.append(link);
      }
      node.append(inner);
      doc.querySelector("main")?.append(node);
    }
  }
  return warnings;
}
