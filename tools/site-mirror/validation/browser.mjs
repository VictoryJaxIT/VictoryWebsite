/**
 * @edit-guide
 * Homepage, navigation, image and route browser checks. Edit visitor-flow assertions here; screenshots and logs go to docs/migration/validation/.
 */
import { chromium } from "@playwright/test";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import assert from "node:assert/strict";
const base = process.env.SITE_URL || "http://127.0.0.1:3000";
await mkdir("docs/migration/validation", { recursive: true });
const browser = await chromium.launch({ channel: "msedge", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto(base, { waitUntil: "networkidle" });
// HOME FLOW: section order and real utility output protect the new Tailwind composition.
assert.deepEqual(
  await page
    .locator("main > section[id]")
    .evaluateAll((sections) => sections.map((section) => section.id)),
  [
    "welcome",
    "home-worship",
    "home-connect",
    "home-events",
    "home-families",
    "home-visit",
    "home-giving",
  ],
);
assert.equal(
  await page
    .locator("#welcome")
    .evaluate((section) => getComputedStyle(section).paddingTop),
  "96px",
);
assert.equal(
  await page
    .locator("#home-worship")
    .evaluate((section) => getComputedStyle(section).backgroundColor),
  "rgb(232, 240, 252)",
);
for (
  let y = 0;
  y < (await page.locator("body").evaluate((e) => e.scrollHeight));
  y += 700
) {
  await page.evaluate((y) => window.scrollTo(0, y), y);
  await page.waitForTimeout(100);
}
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(500);
await page.screenshot({
  path: "docs/migration/validation/home-desktop.png",
  fullPage: true,
});
await page.screenshot({ path: "docs/migration/validation/home-top.png" });
console.log(
  "HOMEPAGE",
  await page.title(),
  await page
    .locator("body")
    .evaluate((e) => ({ width: e.scrollWidth, height: e.scrollHeight })),
  "ERRORS",
  errors,
);
console.log(
  "IMAGES",
  await page
    .locator("img")
    .evaluateAll((es) =>
      es.filter((e) => !e.complete || e.naturalWidth === 0).map((e) => e.src),
    ),
);
const brokenImages = await page
  .locator("img")
  .evaluateAll((es) =>
    es.filter((e) => !e.complete || !e.naturalWidth).map((e) => e.src),
  );
assert.deepEqual(brokenImages, [], "All homepage images must load");
assert.equal(
  await page.locator(".utility-links a").last().getAttribute("href"),
  "https://app.sharefaith.com/App/Form/57e696b1-79e7-4087-aa03-9db257b02218",
);
assert.equal(
  await page.locator(".utility-links a").first().getAttribute("href"),
  "https://victorypreschool.org/",
);
if (!process.argv.includes("--screenshots-only")) {
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByText("About", { exact: false })
    .first()
    .click();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Our Staff" })
    .click();
  await page.waitForURL("**/staff*");
  console.log("DESKTOP NAV", page.url());
  await page.goto(base);
}
await page.setViewportSize({ width: 390, height: 844 });
await page.screenshot({
  path: "docs/migration/validation/home-mobile.png",
  fullPage: true,
});
await page.screenshot({
  path: "docs/migration/validation/home-mobile-top.png",
});
console.log(
  "MOBILE WIDTH",
  await page.locator("body").evaluate((e) => e.scrollWidth),
);
assert.ok(
  await page.locator("body").evaluate((e) => e.scrollWidth <= 390),
  "Mobile homepage must not overflow",
);
if (!process.argv.includes("--screenshots-only")) {
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.keyboard.press("Escape");
  assert.equal(
    await page
      .getByRole("button", { name: "Open navigation" })
      .getAttribute("aria-expanded"),
    "false",
  );
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Next Steps", exact: true })
    .click();
  await page.waitForURL("**/next*");
  console.log("MOBILE NAV", page.url());
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByText("Connect & Grow", { exact: true })
    .click();
  await page
    .getByRole("navigation", { name: "Mobile navigation" })
    .getByRole("link", { name: "Bible Studies", exact: true })
    .click();
  await page.waitForURL("**/study*");
  const routes = JSON.parse(
    await readFile("content/generated/pages.json", "utf8"),
  );
  const results = [];
  for (const p of routes) {
    const r = await page.request.get(base + p.route);
    results.push({ route: p.route, status: r.status() });
  }
  await writeFile(
    "docs/migration/validation/routes.json",
    JSON.stringify(results, null, 2),
  );
  console.log(
    "ROUTES",
    results.length,
    "FAILURES",
    results.filter((r) => r.status !== 200),
  );
  assert.deepEqual(
    results.filter((r) => r.status !== 200),
    [],
    "Every inventoried route must resolve",
  );
  assert.equal(
    (await page.request.get(base + "/this-page-does-not-exist")).status(),
    404,
  );
}
await writeFile(
  "docs/migration/validation/browser-errors.json",
  JSON.stringify(errors, null, 2),
);
await browser.close();
assert.deepEqual(errors, [], "No application browser errors");
