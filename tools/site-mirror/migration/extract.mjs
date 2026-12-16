/**
 * @edit-guide
 * Reference-to-React snapshot compiler. Edit content conversion, local asset mapping and generated visual rules here; outputs are overwritten by migrate:extract.
 */
// Compile public reference markup into a small, inert React content model.
// No WordPress/Elementor markup, scripts, forms, event handlers, or runtime is shipped.
import { load } from "cheerio";
import postcss from "postcss";
import { readFile, writeFile, mkdir, copyFile, unlink } from "node:fs/promises";
import path from "node:path";
const inventory = JSON.parse(await readFile("mirror/inventory.json", "utf8"));
const manifest = JSON.parse(await readFile("mirror/manifest.json", "utf8"));
await mkdir("content/generated", { recursive: true });
await mkdir("styles/generated", { recursive: true });
await mkdir("public/assets/victory", { recursive: true });
const assetMap = {};
// ASSETS: preserve source-to-local provenance; deduplicated mirror paths share app files.
let oldAssets = {};
try {
  oldAssets = JSON.parse(
    await readFile("content/generated/assets.json", "utf8"),
  );
} catch {}
for (const [url, res] of Object.entries(manifest)) {
  if (
    res.status !== 200 ||
    !res.file ||
    (!/\.(?:avif|webp|png|jpe?g|gif|svg|ico|pdf|docx?|xlsx?|pptx?|woff2?|ttf|mp3|m4a|mp4|webm)(?:\?|$)/i.test(
      url,
    ) &&
      !res.type?.includes("application/pdf"))
  )
    continue;
  const name =
    path.basename(res.file) +
    (res.type?.includes("application/pdf") && !res.file.endsWith(".pdf")
      ? ".pdf"
      : "");
  await copyFile("mirror/" + res.file, "public/assets/victory/" + name);
  assetMap[url] = "/assets/victory/" + name;
}
// Keep imported church content on the same routes as the preschool navigation.
const preschoolPaths = new Map([
  ["/", "/preschool/"],
  ["/3-year-old-preschool/", "/preschool/3s/"],
  ["/4yearoldpreschool/", "/preschool/vpk/"],
  ["/wee-learn/", "/preschool/curriculum/"],
  ["/leadership/", "/preschool/team/"],
  ["/request-a-tour/", "/preschool/tour/"],
  ["/teaching/", "/preschool/tuition/"],
  ["/calendar/", "/preschool/calendar/"],
  ["/family-resources/", "/preschool/family-resources/"],
  ["/media/", "/preschool/handbook/"],
  ["/parentcorner/newsletter/", "/preschool/newsletter/"],
  ["/testimonials/", "/preschool/reviews/"],
  ["/contact-us/", "/preschool/contact/"],
  ["/mornings-with-mommy/", "/mwm/"],
  ["/what-we-believe/", "/beliefs/"],
]);
function local(raw, base = "https://victorylutheran.org/") {
  if (!raw || /^(?:mailto:|tel:|#)/i.test(raw)) return raw;
  try {
    const u = new URL(raw, base);
    if (!["http:", "https:"].includes(u.protocol)) return "";
    const lookup = u.href;
    if (assetMap[lookup]) return assetMap[lookup];
    if (/^(www\.)?victorypreschool\.org$/.test(u.hostname)) {
      const route = preschoolPaths.get(u.pathname.replace(/\/?$/, "/"));
      if (route) return route + u.search + u.hash;
    }
    if (["victorylutheran.org", "www.victorylutheran.org"].includes(u.hostname))
      return u.pathname + u.search + u.hash;
    return u.href;
  } catch {
    return "";
  }
}
// DESIGN TOKENS: translate reference variables without loading the legacy runtime.
const vars = {};
const kit = Object.entries(manifest).find(([url]) =>
  url.includes("/css/post-34.css"),
);
if (kit?.[1].file)
  postcss
    .parse(await readFile("mirror/" + kit[1].file, "utf8"))
    .walkDecls((d) => {
      if (d.prop.startsWith("--e-global-") && !d.parent.parent?.name)
        vars[d.prop] = d.value;
    });
function resolve(value) {
  return value
    .replace(
      /var\(\s*--e-global-([\w-]+)\s*\)/g,
      (_, v) => `var(--reference-${v})`,
    )
    .replace(/url\(["']?([^"')]+)["']?\)/g, (_, u) => `url("${local(u)}")`);
}
const cssOut = [];
const pages = [];
const unsupported = [];
if (kit?.[1].file)
  postcss
    .parse(await readFile("mirror/" + kit[1].file, "utf8"))
    .walkRules((rule) => {
      const values = [];
      rule.walkDecls((d) => {
        if (d.prop.startsWith("--e-global-"))
          values.push(
            `${d.prop.replace("--e-global-", "--reference-")}:${d.value}`,
          );
      });
      if (values.length) {
        let css = `:root{${values.join(";")}}`;
        if (rule.parent.name === "media")
          css = `@media ${rule.parent.params}{${css}}`;
        cssOut.push(css);
      }
    });
// SHARED SITE DATA: logo, giving, social and map destinations used by the shell.
const homeRecord = inventory.find((page) => new URL(page.url).pathname === "/");
if (!homeRecord) throw new Error("The completed mirror has no homepage.");
const home = load(await readFile("mirror/" + homeRecord.file, "utf8"));
const icon = home('link[rel="icon"][sizes="32x32"]').attr("href");
if (icon && assetMap[icon])
  await copyFile("public" + assetMap[icon], "app/icon.png");
const headerLinks = home("header a[href]")
  .map((_, e) => ({ label: home(e).text().trim(), href: home(e).attr("href") }))
  .get();
await writeFile(
  "content/generated/site.json",
  JSON.stringify(
    {
      giving: headerLinks.find((l) => l.label === "Give").href,
      social: headerLinks
        .filter((l) => ["Facebook", "Instagram", "Youtube"].includes(l.label))
        .map((l) => ({
          ...l,
          label: l.label === "Youtube" ? "YouTube" : l.label,
        })),
      map:
        home('footer a[href*="maps.app"]').attr("href") ||
        "https://maps.google.com/?q=4651+Kernan+Blvd+S+Jacksonville+FL+32224",
      mapEmbed: home("footer iframe").attr("src"),
    },
    null,
    2,
  ),
);
// PAGE IMPORT: source roots become inert nodes consumed by ContentNode.tsx.
for (const item of inventory) {
  const $ = load(await readFile("mirror/" + item.file, "utf8"));
  let root = $(
    '[data-elementor-type="wp-page"], [data-elementor-type="wp-post"], [data-elementor-type="single-post"], [data-elementor-type="archive"]',
  ).first();
  if (!root.length) root = $("main").first();
  if (!root.length) root = $(".entry-content").first();
  const pageId =
    root.attr("data-elementor-id") || path.basename(item.file).split("-")[0];
  const nodes = new Map();
  const cleanText = (e) => $(e).text().replace(/\s+/g, " ").trim();
  function rich(elements) {
    const result = [];
    for (const e of elements) {
      if (e.type === "text") {
        result.push({ type: "text", text: e.data });
        continue;
      }
      if (e.type !== "tag") continue;
      if (
        $(e).is(
          ".ssp-loader,.player-panels,.playback__timers,.ssp-progress,.player-panels-nav,.screen-reader-text",
        )
      )
        continue;
      if (
        [
          "script",
          "style",
          "form",
          "input",
          "select",
          "textarea",
          "button",
          "svg",
          "noscript",
        ].includes(e.name)
      )
        continue;
      if (e.name === "iframe") {
        result.push({
          type: "embed",
          src: $(e).attr("src") || "",
          title: $(e).attr("title") || item.title,
          height: $(e).attr("height"),
        });
        continue;
      }
      if (e.name === "img") {
        result.push({
          type: "image",
          src: local($(e).attr("src"), item.url),
          alt: $(e).attr("alt") || "",
          width: Number($(e).attr("width")) || 1000,
          height: Number($(e).attr("height")) || 700,
        });
        continue;
      }
      if (["audio", "video"].includes(e.name)) {
        result.push({
          type: e.name,
          src: local(
            $(e).attr("src") || $(e).find("source").attr("src"),
            item.url,
          ),
        });
        continue;
      }
      const children = rich(e.children || []);
      const tag = [
        "div",
        "article",
        "p",
        "strong",
        "b",
        "em",
        "i",
        "u",
        "s",
        "br",
        "ul",
        "ol",
        "li",
        "a",
        "h2",
        "h3",
        "h4",
        "h5",
        "blockquote",
        "table",
        "thead",
        "tbody",
        "tr",
        "td",
        "th",
        "details",
        "summary",
        "time",
      ].includes(e.name)
        ? e.name
        : "span";
      result.push({
        type: "rich",
        tag,
        children,
        ...(tag === "a" ? { href: local($(e).attr("href"), item.url) } : {}),
        ...(e.attribs.id ? { anchor: e.attribs.id } : {}),
      });
    }
    return result;
  }
  function parse(e) {
    if (e.type !== "tag") return null;
    const el = $(e),
      widget = el.attr("data-widget_type")?.split(".")[0],
      id = el.attr("data-id");
    if (el.hasClass("hidden")) return null;
    const base = {
      key: `p${pageId}-${id || nodes.size}`,
      anchor: el.attr("id"),
      hiddenDesktop: el.hasClass("elementor-hidden-desktop"),
      hiddenTablet: el.hasClass("elementor-hidden-tablet"),
      hiddenMobile: el.hasClass("elementor-hidden-mobile"),
    };
    let node;
    if (widget) {
      // Production hides this fallback whenever the public event query has cards.
      if (el.attr("id") === "emptyMessage" && root.find("article").length)
        return null;
      const container = el.children(".elementor-widget-container").length
        ? el.children(".elementor-widget-container")
        : el;
      if (widget === "heading" || widget === "theme-post-title")
        node = {
          ...base,
          type: "heading",
          tag: el.find("h1,h2,h3,h4").first()[0]?.name || "h2",
          children: rich(el.find("h1,h2,h3,h4").first().contents().toArray()),
        };
      else if (widget === "image") {
        const img = el.find("img").first();
        node = {
          ...base,
          type: "image",
          src: local(img.attr("src"), item.url),
          alt: img.attr("alt") || "",
          width: Number(img.attr("width")) || 1000,
          height: Number(img.attr("height")) || 700,
          href: local(el.find("a").attr("href"), item.url),
        };
      } else if (widget === "button") {
        const a = el.find("a").first();
        node = {
          ...base,
          type: "button",
          href: local(a.attr("href"), item.url),
          text: cleanText(a),
        };
      } else if (widget === "nested-accordion") {
        node = {
          ...base,
          type: "accordion",
          items: el
            .find("details")
            .map((_, d) => ({
              title:
                cleanText(
                  $(d).find("summary .e-n-accordion-item-title-text").first(),
                ) || cleanText($(d).find("summary").first()),
              children: $(d)
                .children()
                .not("summary")
                .toArray()
                .map(parse)
                .filter(Boolean),
            }))
            .get(),
        };
      } else if (
        widget === "spacer" ||
        widget === "icon" ||
        widget === "divider"
      )
        node = { ...base, type: widget };
      else if (widget === "html" && container.text().includes("pdfjsLib")) {
        const pdf = container
          .html()
          .match(/https:\/\/victorylutheran\.org\/[^"'\s]+\.pdf/)?.[0];
        node = {
          ...base,
          type: "document",
          src: local(pdf),
          title: "Worship bulletin",
        };
      } else if (
        widget === "html" &&
        el.find('iframe[src*="calendar.google.com"]').length
      ) {
        node = {
          ...base,
          type: "calendar",
          items: el
            .find("iframe")
            .map((_, f) => ({
              title: $(f).attr("src").includes("AGENDA")
                ? "Agenda"
                : "Calendar",
              children: [
                {
                  type: "embed",
                  src: $(f).attr("src"),
                  title: "Victory Lutheran Church & Preschool Calendar",
                  height: 600,
                },
              ],
            }))
            .get(),
        };
      } else if (widget === "shortcode" && el.find("form").length) {
        node = {
          ...base,
          type: "form-link",
          href: item.url,
          text: "Open registration form",
          fields: el
            .find("label")
            .map((_, l) => cleanText(l))
            .get(),
        };
        unsupported.push({
          url: item.url,
          feature: "Server-backed form",
          widget,
        });
      } else {
        node = {
          ...base,
          type: "content",
          children: rich(container.contents().toArray()),
        };
        if (
          widget === "shortcode" &&
          !cleanText(container) &&
          !el.find("iframe").length
        )
          unsupported.push({
            url: item.url,
            feature: "Empty public shortcode output",
            widget,
          });
        if (
          widget === "html" &&
          el.find("script").length &&
          new URL(item.url).pathname !== "/calendar/"
        )
          unsupported.push({
            url: item.url,
            feature: "Script-based HTML widget requires manual review",
            widget,
          });
      }
    } else {
      let children = el.children(".e-con-inner").length
        ? el.children(".e-con-inner").children()
        : el.children();
      if (
        el.attr("data-element_type") === "container" ||
        el.attr("data-e-type") === "container" ||
        el.hasClass("elementor-section") ||
        el.hasClass("elementor-column")
      ) {
        node = {
          ...base,
          type: "section",
          boxed:
            el.hasClass("e-con-boxed") ||
            el.hasClass("elementor-section-boxed"),
          children: children.toArray().map(parse).filter(Boolean),
        };
      } else
        node = {
          ...base,
          type: "content",
          children: rich(el.contents().toArray()),
        };
    }
    if (id) nodes.set(id, node);
    return node;
  }
  let blocks = root.children().toArray().map(parse).filter(Boolean);
  blocks = blocks.filter((n) => !(n.type === "section" && !n.children?.length));
  // Older archive and podcast templates are static semantic content as well.
  if (!blocks.length)
    blocks = [{ type: "content", children: rich(root.contents().toArray()) }];
  const sheets = $('link[rel="stylesheet"]')
    .map((_, e) => $(e).attr("href"))
    .get()
    .filter((u) => u.includes(`/post-${pageId}.css`));
  for (const sheet of sheets) {
    if (!manifest[sheet]?.file) continue;
    const ast = postcss.parse(
      await readFile("mirror/" + manifest[sheet].file, "utf8"),
    );
    ast.walkRules((rule) => {
      const match = rule.selector.match(
        /\.elementor-element-([a-zA-Z0-9]+)(?![\w-])/,
      );
      if (!match || !nodes.has(match[1])) return;
      if (
        /:hover|:focus|::|svg|icon-list-icon|button-content-wrapper/.test(
          rule.selector,
        )
      )
        return;
      const node = nodes.get(match[1]);
      const tail =
        rule.selector
          .split(`.elementor-element-${match[1]}`)[1]
          ?.split(",")[0] || "";
      let target = `.b-${node.key}`;
      if (tail.includes(" img")) target += " img";
      else if (tail.includes(".elementor-heading-title")) target += " > .title";
      else if (tail.includes(".elementor-button")) target += " > .button";
      else if (/ p$/.test(tail)) target += " p";
      else if (
        tail.includes(" .elementor-") &&
        !tail.includes("widget-container")
      )
        return;
      const rules = [],
        layout = [];
      rule.walkDecls((d) => {
        let prop = d.prop;
        if (prop.startsWith("--")) {
          prop = prop.slice(2);
          if (
            !/^(?:display|min-height|width|flex-direction|justify-content|align-items|align-self|gap|row-gap|column-gap|flex-wrap|flex-grow|flex-shrink|border-radius|padding-(?:top|bottom|left|right)|margin-(?:top|bottom|left|right)|z-index|overflow)$/.test(
              prop,
            )
          )
            return;
        }
        if (
          !/^(?:display|width|max-width|min-width|height|min-height|max-height|flex-direction|justify-content|align-items|align-self|gap|row-gap|column-gap|flex-wrap|flex-grow|flex-shrink|border-radius|padding(?:-(?:top|bottom|left|right))?|margin(?:-(?:top|bottom|left|right))?|z-index|overflow|background(?:-color|-image|-size|-position|-repeat)?|color|font-family|font-size|font-weight|line-height|letter-spacing|text-align|text-transform|text-shadow|object-fit|object-position|border(?:-style|-width|-color)?|transform)$/.test(
            prop,
          )
        )
          return;
        let value = resolve(d.value);
        if (
          /var\(\s*--(?!reference-)/.test(value) ||
          value.includes("infinity")
        )
          return;
        if (
          node.boxed &&
          /^(?:display|flex-direction|justify-content|align-items|gap|row-gap|column-gap|flex-wrap)$/.test(
            prop,
          )
        )
          layout.push(`${prop}:${value}`);
        else {
          rules.push(`${prop}:${value}`);
          if (prop === "width" && node.type === "section")
            rules.push(`flex-basis:${value}`, `flex-grow:0`);
        }
      });
      let css =
        (rules.length ? `${target}{${rules.join(";")}}` : "") +
        (layout.length ? `${target}>.section-inner{${layout.join(";")}}` : "");
      for (let p = rule.parent; p && p.type !== "root"; p = p.parent)
        if (p.type === "atrule" && p.name === "media")
          css = `@media ${p.params}{${css}}`;
      if (css) cssOut.push(css);
    });
  }
  const title = item.title.replace(/ - Victory Lutheran Church$/, "");
  const first = blocks[0];
  if (
    first?.type === "section" &&
    first.children?.length === 1 &&
    first.children[0].type === "heading"
  ) {
    first.type = "hero";
    first.children[0].tag = "h1";
  }
  const route = new URL(item.url).pathname.replace(/\/?$/, "/");
  if (!pages.some((p) => p.route === route))
    pages.push({
      url: item.url,
      route,
      title,
      description: item.description,
      blocks,
      status: unsupported.some((u) => u.url === item.url)
        ? "PARTIAL"
        : "MIGRATED",
    });
}
// LOCAL FONTS: only emit font faces whose assets have been captured locally.
const fontCSS = [];
for (const [url, res] of Object.entries(manifest))
  if (/\/(petrona|montserrat|raleway)\.css/.test(url) && res.file) {
    const ast = postcss.parse(await readFile("mirror/" + res.file, "utf8"));
    ast.walkAtRules("font-face", (r) => {
      let s = r
        .toString()
        .replace(
          /url\(["']?([^"')]+)["']?\)/g,
          (_, u) => `url("${local(u, url)}")`,
        );
      if (!s.includes("https://")) fontCSS.push(s);
    });
  }
await writeFile("content/generated/pages.json", JSON.stringify(pages, null, 2));
await writeFile(
  "content/generated/assets.json",
  JSON.stringify(assetMap, null, 2),
);
await writeFile(
  "content/generated/unsupported.json",
  JSON.stringify(unsupported, null, 2),
);
const generatedNotice =
  "/* GENERATED by tools/site-mirror/migration/extract.mjs. Edit extraction rules there; hand-authored visual fixes belong in styles/baseline.css. */\n";
await writeFile(
  "styles/generated/reference-layout.css",
  generatedNotice + cssOut.join("\n"),
);
await writeFile(
  "styles/generated/fonts.css",
  generatedNotice + fontCSS.join("\n"),
);
// CLEANUP: remove only obsolete files previously owned by this asset importer.
const usedAssets = new Set(Object.values(assetMap));
const assetRoot = path.resolve("public/assets/victory");
for (const file of new Set(Object.values(oldAssets)))
  if (!usedAssets.has(file) && /^\/assets\/victory\/[a-f0-9]{12}-/.test(file)) {
    const target = path.resolve("public" + file);
    if (target.startsWith(assetRoot + path.sep))
      await unlink(target).catch(() => {});
  }
console.log(
  `Extracted ${pages.length} routes; ${Object.keys(assetMap).length} local assets; ${unsupported.length} review items.`,
);
