/**
 * @edit-guide
 * Inventory and issue-register generator. Edit migration status decisions and documentation templates here; migration:docs overwrites generated reports.
 */
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { load } from "cheerio";
const read = async (p) => JSON.parse(await readFile(p, "utf8"));
const inventory = await read("mirror/inventory.json"),
  pages = await read("content/generated/pages.json"),
  manifest = await read("mirror/manifest.json"),
  failures = await read("mirror/failures.json"),
  unsupported = await read("content/generated/unsupported.json"),
  run = await read("mirror/run.json");
await mkdir("docs/migration", { recursive: true });
await mkdir("docs/architecture", { recursive: true });
const normalize = (url) => new URL(url).pathname.replace(/\/?$/, "/");
const unique = (values) => [...new Set(values.filter(Boolean))];
const list = (values) =>
  values.length
    ? unique(values)
        .map((v) => `  - ${v}`)
        .join("\n")
    : "  - None observed in public HTML.";
const nav = {
  "/": "Home / logo",
  "/start/": "Primary: New? Start Here.",
  "/next/": "Primary: Next Steps",
  "/worship/": "Primary: Worship; Connect & Grow: Online Worship",
  "/starting-point/": "Connect & Grow: Starting Point",
  "/connect/": "Connect & Grow: Groups and Classes",
  "/study/": "Connect & Grow: Bible Studies",
  "/mwm/": "Connect & Grow: Mornings with Mommy",
  "/youth/": "Connect & Grow: Youth Group",
  "/sermons/": "Connect & Grow: Sermons",
  "/calendar/": "Primary: Calendar & Events",
  "/beliefs/": "About: What We Believe",
  "/about/": "About: About Us",
  "/staff/": "About: Our Staff",
  "/contact/": "About: Contact Us; footer",
  "/privacy/": "Footer: Privacy Policy",
  "/resources/": "Homepage: Resources",
  "/trunk-or-treat-2026/": "Announcement bar; Calendar & Events",
};
for (const page of pages)
  if (page.route === "/resources/") page.status = "MANUAL REVIEW";
await writeFile("content/generated/pages.json", JSON.stringify(pages, null, 2));
const counts = {
  discoveredUrls: inventory.length,
  routes: pages.length,
  canonicalPages: new Set(inventory.map((p) => normalize(p.finalUrl))).size,
  migrated: pages.filter((p) => p.status === "MIGRATED").length,
  partial: pages.filter((p) => p.status === "PARTIAL").length,
  manualReview: pages.filter((p) => p.status === "MANUAL REVIEW").length,
  failedRequests: failures.length,
  uniqueMissingResources: new Set(failures.map((f) => f.url.split("?")[0]))
    .size,
};
await writeFile(
  "docs/migration/summary.json",
  JSON.stringify({ ...counts, capturedAt: run.capturedAt }, null, 2),
);
let out = `# Victory Lutheran public site inventory\n\nCaptured ${run.capturedAt}. Scope: public HTML linked from the homepage and six sitemap indexes, recursively following same-domain anchors and document-level next/previous pagination. No private/admin endpoint discovery or authentication. Public author archives are visitor pages, not admin endpoints.\n\n${counts.discoveredUrls} HTML URL spellings; ${counts.routes} distinct local paths; ${counts.canonicalPages} distinct final production paths after redirects. The slashless sermons URL is grouped with /sermons/. /podcast/ and /podcasts/victory-lutheran-church-sermons/ are retained as public aliases.\n\n| Status | Local routes |\n|---|---:|\n| MIGRATED | ${counts.migrated} |\n| PARTIAL | ${counts.partial} |\n| MANUAL REVIEW | ${counts.manualReview} |\n\nMIGRATED means the public content and baseline visitor behavior are implemented, not a claim of pixel-perfect parity. PARTIAL routes have the specific gaps below. MANUAL REVIEW preserves an existing unfinished production page. EXTERNAL applies to service destinations in the integration register, not local routes. Content is a dated snapshot; external embeds remain live.\n\n## Route summary\n\n| Path | Page title | Status |\n|---|---|---|\n`;
out +=
  pages
    .map(
      (p) => `| ${p.route} | ${p.title.replaceAll("|", "/")} | ${p.status} |`,
    )
    .join("\n") + "\n";
for (const page of pages) {
  const item = inventory.find((p) => normalize(p.url) === page.route);
  const aliases = inventory
    .filter((p) => normalize(p.url) === page.route)
    .map((p) => p.url);
  const html = await readFile("mirror/" + item.file, "utf8"),
    $ = load(html);
  const id = $(
    '[data-elementor-type="wp-page"],[data-elementor-type="wp-post"],[data-elementor-type="single-post"],[data-elementor-type="archive"]',
  )
    .first()
    .attr("data-elementor-id");
  const styles = [];
  for (const [url, res] of Object.entries(manifest))
    if (url.includes(`/post-${id}.css`) && res.file)
      styles.push(await readFile("mirror/" + res.file, "utf8"));
  const backgrounds = unique(
    [
      ...item.backgrounds,
      ...styles.join("\n").matchAll(/url\(["']?([^"')]+)["']?\)/g),
    ].map((x) => (typeof x === "string" ? x : x[1])),
  );
  const documents = unique([
    ...item.downloads.map((l) => l.url),
    ...item.internalLinks
      .filter((l) => manifest[l.url]?.type?.includes("application/pdf"))
      .map((l) => l.url),
    ...[
      ...html.matchAll(/https:\/\/victorylutheran\.org\/[^"'\s<>]+\.pdf/g),
    ].map((m) => m[0]),
  ]);
  const external = unique(
    [
      ...item.externalLinks.map((l) => l.url),
      ...item.iframes.map((f) => f.src),
    ].filter((s) => /^https?:/.test(s)),
  );
  const domains = unique(external.map((u) => new URL(u).hostname));
  const notes = unsupported
    .filter((u) => u.url === item.url)
    .map((u) => u.feature);
  if (page.route === "/resources/")
    notes.push(
      "Production itself says Under construction / Coming Soon. Reproduced without inventing resources; owner review is needed.",
    );
  if (page.route === "/victory-golf-tournament-2026/")
    notes.push(
      "Historical registration form exists inside a source-hidden container. Hidden state is preserved; Forminator backend is not migrated.",
    );
  if (page.route === "/worship/")
    notes.push(
      "Public bulletin PDF captured locally and displayed using the browser PDF viewer plus download; legacy PDF.js runtime replaced. Connection form links to the original public page.",
    );
  if (page.route === "/calendar/")
    notes.push(
      "Google Calendar month/agenda iframes retained. The captured empty-state condition is reimplemented; confirm all six live calendars with church staff.",
    );
  if (page.route === "/beliefs/")
    notes.push(
      "Belief text/images and responsive sections preserved. Scroll-triggered background replacement is not implemented.",
    );
  if (page.route === "/")
    notes.push(
      "Section order, public text, photos, announcement, navigation, CTA destinations and giving preserved. Mobile hero uses cover sizing to avoid the source white-on-white heading defect. Source-hidden prior worship series stays hidden.",
    );
  if (page.route.startsWith("/podcast/"))
    notes.push(
      "Native React audio player, local MP3, speed selection, download and copy-link replace Castos runtime. Apple Podcasts and YouTube links retained.",
    );
  if (item.finalUrl !== item.url)
    notes.push(
      `Production redirects to ${item.finalUrl}; local public path remains accessible.`,
    );
  out += `\n## ${page.title}\n\n- URL(s):\n${list(aliases)}\n- Page title: ${item.title}\n- Local route: ${page.route}\n- Navigation location: ${nav[page.route] || "Linked content / sitemap / archive; not a primary navigation item."}\n- Migration status: **${page.status}**\n- Internal links (including shared header/footer):\n${list(item.internalLinks.map((l) => l.url))}\n- External links (including mail/telephone):\n${list(item.externalLinks.map((l) => l.url))}\n- Images (source URLs; successful captures mapped in content/generated/assets.json):\n${list(item.images.map((i) => i.url + (i.alt ? ` — alt: ${i.alt}` : "")))}\n- Background images / visual assets:\n${list(backgrounds)}\n- Downloadable files:\n${list(documents)}\n- Forms:\n${list(item.forms.map((f) => `${f.method.toUpperCase()} ${f.action}; visible field metadata: ${JSON.stringify(f.fields)}. Server behavior unverified; no submission attempted.`))}\n- Iframes:\n${list(item.iframes.map((f) => `${f.src} — ${f.title || "No source title"}`))}\n- Embedded media:\n${list(item.media.map((m) => JSON.stringify(m)))}\n- YouTube links or embeds:\n${list(unique([...item.youtube, ...external.filter((u) => /youtu/.test(u))]))}\n- Events/calendar functionality: ${page.route === "/calendar/" ? "Live Google Calendar embed (six source calendars), responsive month/agenda presentation, captured event cards." : /calendar|trunk|festival|golf|vbs|cleanup|youth/.test(page.route) ? "Captured public event text/cards and original registration/contact links; static snapshot." : "Shared Calendar & Events navigation; no page-specific event engine observed."}\n- Giving links:\n${list(external.filter((u) => /sharefaith.*Form/.test(u)))}\n- Important integrations: ${domains.join(", ") || "None observed"}\n- Notes:\n${list(notes.length ? notes : ["Static visitor content migrated. Shared third-party embeds/links remain external and were not mirrored."])}\n`;
}
out +=
  "\n## External integration register\n\nAll destinations below are **EXTERNAL**. They were discovered from Victory pages, not crawled recursively, and are not included in local route totals.\n\n";
const externalUrls = await read("mirror/integrations.json");
out += list(externalUrls) + "\n";
await writeFile("docs/migration/site-inventory.md", out);
const issues = `# Migration issues and manual review\n\nReference capture: ${run.capturedAt}. See site-inventory.md for every affected URL and external destination.\n\n## Confirmed missing public resources\n\n${failures.map((f) => `- HTTP ${f.status}: ${f.url}\n  - Referenced by: ${f.from}`).join("\n")}\n\nThese are ${counts.failedRequests} failed requests for ${counts.uniqueMissingResources} distinct resource paths: eight cache-key variants of a Seriously Simple Podcasting stylesheet and one missing Open Graph image for Exactly What I Need. No discovered HTML page returned an error. A JavaScript template expression was initially mistaken for a URL; the crawler now ignores template expressions, and it is not reported as a production broken link.\n\n## Partial functionality / launch review\n\n- **/starting-point/**: Forminator registration is server-backed. The initial public HTML exposes an empty form shell; backend field definitions, recipients, validation, spam protection and delivery cannot be recovered safely from public HTML. The baseline links to the original public form. This fallback must be replaced before repointing victorylutheran.org, or it will point back to itself. No form was submitted.\n- **/worship/**: Same limitation for the Forminator connection card. Existing external Google Forms connection-card links elsewhere remain usable. The current bulletin PDF is local and downloadable; native PDF rendering replaces custom PDF.js pagination. PDF display depends on the browser; the download is always available.\n- **/calendar/**: MIGRATED. Live Google Calendar retains its six public calendars and responsive month/agenda views. The original empty-event message condition is evaluated from captured event cards, avoiding contradictory content. Verify external provider availability on deployment; event cards are a snapshot.\n- **/beliefs/**: Belief content and photographs are present, but the scroll-driven background transitions need manual visual review. No original script is shipped.\n- **/resources/**: The source page is Under construction / Coming Soon. That state is preserved, and the inventory labels the route MANUAL REVIEW rather than inventing content.\n- **Historical golf registration**: Forminator form 8155 is in a hidden source section; hidden state is preserved. Reopening registration requires backend work outside this task.\n- **Time-sensitive content**: Historical festivals, studies, youth events, the current sermon series, announcement and bulletin remain as captured. Church staff should decide when to update/archive them.\n- **Podcast feed continuity**: Public sermon pages and native audio/downloads work locally. The WordPress RSS feed endpoint and Castos analytics, AJAX controls, share-panel embed-code generation and subscriber backend are not replicated. Plan feed continuity before domain cutover. Apple Podcasts/Amazon/YouTube Music remain external.\n- **External destination health**: URLs are preserved. No unrelated external service was crawled, no donation submitted, no signup sent, and no remote account configuration verified. Availability, embed policies and delivery require owner review.\n- **Source mobile hero defect**: At 390px the production image covers only the top of a tall hero and its white heading falls into white space. The baseline keeps the same image/heading but uses mobile cover sizing for readability.\n- **Visual fidelity**: Original copy, section nesting, photos, colors, typography, responsive breakpoints and visual declaration values are retained in an inert React model. Some iconography, archive cards, media controls and footer spacing differ. Source scroll-entry animations are omitted so content is visible immediately. This is a baseline, not a pixel-perfect certification.\n\n## ShareFaith and legacy systems\n\n- Giving goes to the original ShareFaith form: https://app.sharefaith.com/App/Form/57e696b1-79e7-4087-aa03-9db257b02218. Keep this external; payment processing and credentials are out of scope.\n- ShareFaith hosting/branding uses a public footer-logo asset and mu-plugin path containing sfadmin/admin. This is a linked static stylesheet/image, not an admin endpoint. No admin UI or API was visited. Vendor branding/runtime is not included in the application.\n- Elementor supplies layout, navigation, accordion, responsive visibility and animation behavior; these are React/CSS or native details/summary in the baseline. WordPress, Elementor, Forminator, Castos and PDF.js runtime scripts are not copied into the application. Their reference CSS/HTML remains only under ignored mirror/.\n- Google Forms, Google Calendar, Google Maps/Apple Maps, Google Drive, YouTube, Apple Podcasts, Amazon Music, Facebook, Instagram, X share links, Zoom, SignUpGenius, WELS and Victory Preschool are documented external destinations.\n\n## Crawl boundaries and reproducibility\n\n- Seeds: homepage, robots.txt and the sitemap index named by robots.txt; six child indexes. Follow only discovered Victory links, document-level next/previous pagination and literal public asset references (including escaped JSON URLs). No brute force, admin access or credentials.\n- Same-domain redirects are followed with an eight-hop limit. Off-domain redirects are logged and not downloaded. Requests are sequential and delayed at least 350ms by default (250ms minimum). Timeout: 30 seconds.\n- URL deduplication and content-hash deduplication prevent repeated stored assets. Cached reruns reuse successful captures and retry failures. Use --refresh-pages for live discovery with cached media, or --refresh to refetch all resources.\n- Feeds, trackbacks, scripts, unknown query navigation and dynamic calendar expansion are not crawled as visitor pages. JavaScript-generated links that are absent from initial HTML/sitemaps can require manual review.\n- The mirror is raw source/reference material, not a functional offline WordPress installation. Application assets are local under public/assets/victory.\n`;
await writeFile("docs/migration/issues.md", issues);
console.log(counts);
