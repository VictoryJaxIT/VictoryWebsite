/**
 * @edit-guide
 * All-page desktop/mobile rendering audit. Edit viewport and layout checks here; page implementation belongs in the owning feature.
 */
import { chromium } from "@playwright/test";
import { readFile, writeFile } from "node:fs/promises";
const base = process.env.SITE_URL || "http://127.0.0.1:3001";
const pages = JSON.parse(
  await readFile("content/generated/pages.json", "utf8"),
);
const browser = await chromium.launch({ channel: "msedge", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
let current = "";
page.on("pageerror", (e) => errors.push({ route: current, error: e.message }));
page.on("console", (m) => {
  if (
    m.type() === "error" &&
    /hydration|cannot be a descendant|cannot contain/i.test(m.text())
  )
    errors.push({ route: current, error: m.text() });
});
const results = [];
for (const p of pages) {
  current = p.route;
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(base + p.route, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(150);
  results.push({
    route: p.route,
    ...(await page.locator("main").evaluate((e) => ({
      textLength: e.innerText.length,
      headings: e.querySelectorAll("h1").length,
      width: document.body.scrollWidth,
    }))),
  });
  if (
    [
      "/staff/",
      "/calendar/",
      "/beliefs/",
      "/podcast/continue-to-confess-jesus-as-lord-sermon/",
      "/category/news-and-events/",
    ].includes(p.route)
  )
    await page.screenshot({
      path: `docs/migration/validation/page-${p.route.split("/").filter(Boolean).join("-")}.png`,
      fullPage: true,
    });
  await page.setViewportSize({ width: 390, height: 844 });
  // Let source responsive transitions and image layout settle after resizing.
  await page.waitForTimeout(500);
  results.at(-1).mobileWidth = await page.evaluate(
    () => document.body.scrollWidth,
  );
  if (results.at(-1).mobileWidth > 390) {
    console.log(
      "Overflow elements",
      p.route,
      await page.locator("body *").evaluateAll((elements) =>
        elements
          .filter((e) => e.getBoundingClientRect().right > 391)
          .map((e) => ({
            tag: e.tagName,
            className: e.className,
            parent: e.parentElement?.className,
            text: e.textContent?.slice(0, 60),
          }))
          .slice(0, 15),
      ),
    );
  }
}
await browser.close();
await writeFile(
  "docs/migration/validation/pages.json",
  JSON.stringify({ results, errors }, null, 2),
);
console.log(
  "PAGES",
  results.length,
  "ERRORS",
  errors,
  "EMPTY",
  results.filter((p) => p.textLength < 20),
  "OVERFLOW",
  results.filter((p) => p.width > 1440 || p.mobileWidth > 390),
);
if (
  errors.length ||
  results.some(
    (p) => p.textLength < 20 || p.width > 1440 || p.mobileWidth > 390,
  )
)
  process.exitCode = 1;
