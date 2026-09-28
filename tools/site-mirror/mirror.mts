/**
 * @edit-guide
 * Public-site capture entry point. Edit crawl scope, discovery, cache policy and saved reference records here; never add authenticated or administrative discovery.
 */
import { load } from "cheerio";
import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile, unlink } from "node:fs/promises";
import path from "node:path";

const ORIGIN = "https://victorylutheran.org";
const ROOT = path.resolve("mirror");
const refresh = process.argv.includes("--refresh");
// Quick audits refresh discovery material while reusing captured binary assets.
const refreshPages = process.argv.includes("--refresh-pages");
const delay = Math.max(250, Number(process.env.MIRROR_DELAY_MS) || 350);
const seen = new Set<string>();
const queue: { url: string; kind: string; from: string }[] = [];
const failures: object[] = [];
const integrations = new Set<string>();
const manifest: Record<
  string,
  { file?: string; type?: string; status: number; finalUrl: string }
> = {};
const pages: object[] = [];
const contentFiles = new Map<string, string>();
let previous: typeof manifest = {};
try {
  previous = JSON.parse(
    await readFile(path.join(ROOT, "manifest.json"), "utf8"),
  );
} catch {}
await mkdir(ROOT, { recursive: true });
const blocked =
  /\/(?:wp-admin|wp-login\.php|wp-json|xmlrpc\.php|cgi-bin)(?:\/|$|\?)/i;
const assetExt =
  /\.(?:avif|webp|png|jpe?g|gif|svg|ico|pdf|docx?|xlsx?|pptx?|csv|txt|css|woff2?|ttf|eot|mp3|mp4|m4a|ogg|webm|zip)(?:$|\?)/i;
function normalize(raw: string, base: string): string | undefined {
  try {
    if (/\$\{|[{}]/.test(raw)) return;
    const u = new URL(raw.replaceAll("&amp;", "&"), base);
    if (!["http:", "https:"].includes(u.protocol)) return;
    if (u.username || u.password || (u.port && u.port !== "443")) return;
    u.hash = "";
    if (
      !["victorylutheran.org", "www.victorylutheran.org"].includes(u.hostname)
    ) {
      integrations.add(u.href);
      return;
    }
    u.protocol = "https:";
    u.hostname = "victorylutheran.org";
    if (blocked.test(u.pathname) || /\/(?:feed|trackback)\/?$/.test(u.pathname))
      return;
    for (const k of [...u.searchParams.keys()])
      if (/^(utm_|fbclid|gclid|replytocom)/.test(k)) u.searchParams.delete(k);
    // Calendar navigation can generate an unbounded crawl. Inventory the public embed instead.
    if (
      [...u.searchParams.keys()].some(
        (k) => !["page", "paged", "p", "ver", "download", "ref"].includes(k),
      )
    )
      return;
    return u.href;
  } catch {
    return;
  }
}
function enqueue(raw: string, base: string, kind = "page") {
  const url = normalize(raw, base);
  if (!url || seen.has(url)) return;
  if (/\.(?:js|php)(?:$|\?)/i.test(url) && !url.includes("?p=")) return;
  seen.add(url);
  queue.push({ url, kind: assetExt.test(url) ? "asset" : kind, from: base });
}
function refs(css: string, base: string) {
  return [...css.matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/g)].map((m) => {
    enqueue(m[1], base, "asset");
    return m[1];
  });
}
async function get(url: string) {
  const discoveryMaterial = /html|css|xml|text\/plain/.test(
    previous[url]?.type || "",
  );
  if (
    !refresh &&
    !(refreshPages && discoveryMaterial) &&
    previous[url]?.file &&
    previous[url].status === 200
  ) {
    try {
      return {
        ...previous[url],
        bytes: await readFile(path.join(ROOT, previous[url].file!)),
      };
    } catch {}
  }
  let target = url;
  for (let n = 0; n < 8; n++) {
    await new Promise((r) => setTimeout(r, delay));
    const response = await fetch(target, {
      redirect: "manual",
      signal: AbortSignal.timeout(30000),
      headers: {
        "User-Agent":
          "VictoryMigrationReference/1.0 (public site migration; rate-limited)",
      },
    });
    if (
      response.status >= 300 &&
      response.status < 400 &&
      response.headers.get("location")
    ) {
      const location = new URL(response.headers.get("location")!, target).href;
      const next = normalize(location, target);
      if (!next)
        return {
          status: response.status,
          finalUrl: location,
          type: "external/redirect",
          bytes: Buffer.from(""),
        };
      target = next;
      continue;
    }
    return {
      status: response.status,
      finalUrl: target,
      type: response.headers.get("content-type") || "",
      bytes: Buffer.from(await response.arrayBuffer()),
    };
  }
  throw new Error("Redirect limit exceeded");
}
enqueue(ORIGIN + "/robots.txt", ORIGIN, "index");
enqueue(ORIGIN + "/", ORIGIN);
// Standard public sitemap, not endpoint guessing. robots.txt also supplies sitemap locations.
enqueue(ORIGIN + "/sitemap_index.xml", ORIGIN, "index");
for (let cursor = 0; cursor < queue.length; cursor++) {
  const { url, kind, from } = queue[cursor];
  try {
    const result = await get(url);
    const { status, finalUrl, type = "", bytes } = result;
    const hash = createHash("sha256").update(url).digest("hex").slice(0, 12);
    const name =
      path.basename(new URL(url).pathname).replace(/[^a-zA-Z0-9._-]/g, "_") ||
      "index";
    const html = type.includes("text/html");
    let file = `${html ? "pages" : "assets"}/${hash}-${name}${html && !name.endsWith(".html") ? ".html" : ""}`;
    if (!html && status === 200) {
      const digest = createHash("sha256").update(bytes).digest("hex");
      if (contentFiles.has(digest)) file = contentFiles.get(digest)!;
      else contentFiles.set(digest, file);
    }
    manifest[url] = {
      status,
      finalUrl,
      type,
      ...(status === 200 ? { file } : {}),
    };
    if (status !== 200) {
      failures.push({ url, status, from, finalUrl });
      continue;
    }
    await mkdir(path.dirname(path.join(ROOT, file)), { recursive: true });
    await writeFile(path.join(ROOT, file), bytes);
    const source = bytes.toString("utf8");
    if (cursor % 20 === 0)
      await writeFile(
        path.join(ROOT, "manifest.json"),
        JSON.stringify(manifest, null, 2),
      );
    if (url.endsWith("/robots.txt"))
      for (const m of source.matchAll(/^Sitemap:\s*(.+)$/gm))
        enqueue(m[1].trim(), url, "index");
    if (/xml/.test(type) || kind === "index") {
      const xml = load(source, { xmlMode: true });
      xml("sitemap > loc, url > loc").each((_, el) =>
        enqueue(
          xml(el).text(),
          url,
          xml(el).parent().is("sitemap") ? "index" : "page",
        ),
      );
    }
    if (type.includes("text/css")) refs(source, finalUrl);
    if (!html) continue;
    const $ = load(source);
    // DISCOVERY: archive pagination can be exposed only as document-level links.
    $('link[rel="next"][href], link[rel="prev"][href]').each((_, e) =>
      enqueue($(e).attr("href")!, finalUrl),
    );
    const links = $("a[href]")
      .map((_, e) => ({
        text: $(e).text().replace(/\s+/g, " ").trim(),
        url: new URL($(e).attr("href")!, finalUrl).href,
      }))
      .get();
    for (const link of links) enqueue(link.url, finalUrl);
    const images: { url: string; alt: string }[] = [];
    $("img").each((_, e) => {
      for (const attr of ["src", "data-src", "data-lazy-src"]) {
        const src = $(e).attr(attr);
        if (!src || src.startsWith("data:")) continue;
        const imageUrl = new URL(src, finalUrl).href;
        images.push({ url: imageUrl, alt: $(e).attr("alt") || "" });
        enqueue(src, finalUrl, "asset");
      }
    });
    $("[srcset], [data-srcset]").each((_, e) => {
      for (const src of (
        $(e).attr("srcset") ||
        $(e).attr("data-srcset") ||
        ""
      ).split(","))
        enqueue(src.trim().split(/\s+/)[0], finalUrl, "asset");
    });
    $('link[rel="stylesheet"], link[rel="icon"], video, audio, source').each(
      (_, e) => {
        for (const a of ["href", "src", "poster"])
          if ($(e).attr(a)) enqueue($(e).attr(a)!, finalUrl, "asset");
      },
    );
    const styles =
      $("style")
        .map((_, e) => $(e).text())
        .get()
        .join("\n") +
      "\n" +
      $("[style]")
        .map((_, e) => $(e).attr("style"))
        .get()
        .join("\n");
    const backgrounds = refs(styles, finalUrl)
      .filter((s) => /\.(webp|png|jpg|jpeg|svg)/i.test(s))
      .map((s) => new URL(s, finalUrl).href);
    $("[data-bg]").each((_, e) => {
      const bg = $(e).attr("data-bg")!;
      enqueue(bg, finalUrl, "asset");
      backgrounds.push(new URL(bg, finalUrl).href);
    });
    const scriptAssets = [
      ...source
        .replaceAll("\\/", "/")
        .replaceAll("&amp;", "&")
        .matchAll(
          /https?:\/\/(?:www\.)?victorylutheran\.org\/[^\s"'<>\\]*?\.(?:pdf|mp3|mp4|jpg|jpeg|webp|png|svg|woff2?)(?:\?[^\s"'<>\\]*)?/gi,
        ),
    ].map((m) => m[0]);
    scriptAssets.forEach((u) => enqueue(u, finalUrl, "asset"));
    const iframes = $("iframe")
      .map((_, e) => ({
        src: $(e).attr("src") || $(e).attr("data-src") || "",
        title: $(e).attr("title") || "",
      }))
      .get();
    // Same-domain public frames are references too; external services remain integrations.
    for (const f of iframes) if (f.src) enqueue(f.src, finalUrl);
    const scripts = $("script[src]")
      .map((_, e) => new URL($(e).attr("src")!, finalUrl).href)
      .get();
    scripts.forEach((s) => normalize(s, finalUrl));
    const forms = $("form")
      .map((_, e) => ({
        action: $(e).attr("action") || finalUrl,
        method: $(e).attr("method") || "get",
        fields: $(e)
          .find("input,textarea,select")
          .map((_, f) => ({
            name: $(f).attr("name"),
            type: $(f).attr("type") || f.tagName,
            label: $(f).attr("placeholder"),
          }))
          .get(),
      }))
      .get();
    const internalLinks = links.filter((l) =>
      /https?:\/\/(www\.)?victorylutheran\.org(?:\/|$)/.test(l.url),
    );
    const externalLinks = links.filter((l) => !internalLinks.includes(l));
    const media = $("video,audio,source")
      .map((_, e) => ({
        tag: e.tagName,
        src: $(e).attr("src") || "",
        poster: $(e).attr("poster") || "",
      }))
      .get();
    const youtube = [
      ...source.matchAll(
        /https?:[^\s"'<>\\]*(?:youtube\.com|youtu\.be)[^\s"'<>\\]*/g,
      ),
    ].map((m) => m[0]);
    pages.push({
      url,
      finalUrl,
      title: $("title").text(),
      description: $('meta[name="description"]').attr("content") || "",
      file,
      navigation: $("nav a")
        .filter((_, e) => $(e).attr("href") === url)
        .map((_, e) => $(e).text().trim())
        .get(),
      internalLinks,
      externalLinks,
      images,
      backgrounds: [...new Set(backgrounds)],
      downloads: links.filter((l) =>
        /\.(pdf|docx?|xlsx?|pptx?|zip|mp3)(\?|$)/i.test(l.url),
      ),
      forms,
      iframes,
      media,
      youtube: [...new Set(youtube)],
      scripts,
      discoveredFrom: from,
    });
    console.log(`[${cursor + 1}/${queue.length}] ${status} ${url}`);
  } catch (error) {
    failures.push({ url, from, error: String(error) });
    manifest[url] = { status: 0, finalUrl: url };
    console.error("FAILED", url, String(error));
  }
  if (cursor % 20 === 0) {
    await writeFile(
      path.join(ROOT, "manifest.json"),
      JSON.stringify(manifest, null, 2),
    );
    await writeFile(
      path.join(ROOT, "inventory.json"),
      JSON.stringify(pages, null, 2),
    );
  }
}
await writeFile(
  path.join(ROOT, "manifest.json"),
  JSON.stringify(manifest, null, 2),
);
await writeFile(
  path.join(ROOT, "inventory.json"),
  JSON.stringify(pages, null, 2),
);
await writeFile(
  path.join(ROOT, "failures.json"),
  JSON.stringify(failures, null, 2),
);
await writeFile(
  path.join(ROOT, "integrations.json"),
  JSON.stringify([...integrations].sort(), null, 2),
);
await writeFile(
  path.join(ROOT, "run.json"),
  JSON.stringify(
    {
      capturedAt: new Date().toISOString(),
      pages: pages.length,
      resources: Object.keys(manifest).length,
      failures: failures.length,
      delayMs: delay,
      refresh,
      refreshPages,
    },
    null,
    2,
  ),
);
const used = new Set(Object.values(manifest).map((r) => r.file));
for (const res of Object.values(previous))
  if (res.file && !used.has(res.file)) {
    const obsolete = path.resolve(ROOT, res.file);
    if (
      obsolete.startsWith(ROOT + path.sep) &&
      /^(assets|pages)\/[a-f0-9]{12}-/.test(res.file)
    )
      await unlink(obsolete).catch(() => {});
  }
console.log(
  `Complete: ${pages.length} pages, ${Object.keys(manifest).length} resources, ${failures.length} failures.`,
);
