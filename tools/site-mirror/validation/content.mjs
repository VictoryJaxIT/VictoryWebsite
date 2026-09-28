/**
 * @edit-guide
 * Static snapshot link and local-asset checks. Edit content validation rules here; extraction and feature files own the actual content.
 */
import { readFile, access, writeFile } from "node:fs/promises";
const pages = JSON.parse(
  await readFile("content/generated/pages.json", "utf8"),
);
const routes = new Set(pages.map((p) => p.route.replace(/\/$/, "")));
const failures = [];
const resources = new Set();
const links = new Set();
async function walk(node, route) {
  for (const key of ["href", "src"]) {
    const url = node[key];
    if (!url || !url.startsWith("/")) continue;
    const pathname = decodeURI(url.split(/[?#]/)[0]);
    if (pathname.startsWith("/assets/")) {
      resources.add(pathname);
      try {
        await access("public" + pathname);
      } catch {
        failures.push({ route, url, reason: "Missing local asset" });
      }
    } else if (pathname) {
      links.add(pathname);
      if (!routes.has(pathname.replace(/\/$/, "")))
        failures.push({ route, url, reason: "Missing internal route" });
    }
  }
  for (const child of node.children || []) await walk(child, route);
  for (const item of node.items || [])
    for (const child of item.children || []) await walk(child, route);
}
for (const p of pages) for (const b of p.blocks) await walk(b, p.route);
const css = await readFile("styles/generated/reference-layout.css", "utf8");
for (const m of css.matchAll(/url\("(\/[^"?]+)"\)/g)) {
  resources.add(m[1]);
  try {
    await access("public" + m[1]);
  } catch {
    failures.push({ url: m[1], reason: "Missing background" });
  }
}
await writeFile(
  "docs/migration/validation/content-check.json",
  JSON.stringify(
    {
      routes: routes.size,
      resources: resources.size,
      internalTargets: links.size,
      failures,
    },
    null,
    2,
  ),
);
console.log({
  routes: routes.size,
  resources: resources.size,
  internalTargets: links.size,
  failures,
});
if (failures.length) process.exitCode = 1;
