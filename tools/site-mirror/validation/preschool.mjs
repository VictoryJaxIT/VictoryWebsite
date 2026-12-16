/**
 * @edit-guide
 * Preschool section smoke test: 13 routes, navigation links, h1 headings,
 * aria-current active links, local image/download assets, and no old-site URLs.
 * Uses fetch + cheerio against http://127.0.0.1:3000. No browser required.
 * Run: node tools/site-mirror/validation/preschool.mjs
 */
import { load } from "cheerio";

const BASE = "http://127.0.0.1:3000";

import assert from "node:assert/strict";

const paths = [
  "",
  "3s",
  "vpk",
  "curriculum",
  "tuition",
  "tour",
  "calendar",
  "family-resources",
  "handbook",
  "newsletter",
  "team",
  "reviews",
  "contact",
].map((slug) => (slug ? "/preschool/" + slug : "/preschool"));
const assets = new Set();
for (const path of paths) {
  const response = await fetch(BASE + path);
  assert.equal(response.status, 200, path);
  const $ = load(await response.text());
  assert.equal($("main h1").length, 1, path);
  assert.equal(
    $("main > .preschool-banner .preschool-banner-inner h1").length,
    1,
    path,
  );
  const links = $('nav[aria-label="Preschool pages"] a');
  const hrefs = (nodes) =>
    nodes.map((_, el) => $(el).attr("href").replace(/\/$/, "")).get();
  assert.deepEqual(hrefs(links).sort(), [...paths].sort(), path);
  assert.deepEqual(hrefs(links.filter('[aria-current="page"]')), [path], path);
  $("a[href],main img[src],main iframe[src]").each((_, el) => {
    const url = new URL($(el).attr("href") || $(el).attr("src"), BASE);
    assert.doesNotMatch(url.hostname, /(^|\.)victorypreschool\.org$/i, path);
    if (url.origin === BASE && url.pathname.startsWith("/assets/"))
      assets.add(url.pathname);
  });
  const banner = $(".preschool-banner").attr("style") || "";
  for (const [asset] of banner.matchAll(/\/assets\/[^)"'\s]+/g))
    assets.add(asset);
}
for (const asset of assets) {
  const response = await fetch(BASE + asset, { method: "HEAD" });
  assert.equal(response.status, 200, asset);
}
console.log(paths.length, "preschool pages and", assets.size, "assets passed.");
