/**
 * @edit-guide
 * Production screenshot reference helper. Edit target viewports and screenshot behavior here; this does not migrate application content.
 */
import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
await mkdir("mirror/screenshots", { recursive: true });
const browser = await chromium.launch({ channel: "msedge", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto("https://victorylutheran.org/", { waitUntil: "networkidle" });
for (
  let y = 0;
  y < (await page.locator("body").evaluate((e) => e.scrollHeight));
  y += 700
) {
  await page.evaluate((y) => window.scrollTo(0, y), y);
  await page.waitForTimeout(200);
}
await page.evaluate(() => window.scrollTo(0, 0));
await page.waitForTimeout(1000);
await page.screenshot({
  path: "mirror/screenshots/production-desktop.png",
  fullPage: true,
});
await page.screenshot({ path: "mirror/screenshots/production-top.png" });
console.log(
  await page.locator("body").evaluate((el) => ({
    html: el.innerHTML.slice(0, 1000),
    headings: [...el.querySelectorAll("h1,h2,h3")].map((h) => ({
      text: h.textContent,
      size: getComputedStyle(h).fontSize,
      font: getComputedStyle(h).fontFamily,
      color: getComputedStyle(h).color,
    })),
    backgrounds: [...el.querySelectorAll("*")]
      .filter((e) => getComputedStyle(e).backgroundImage !== "none")
      .map((e) => ({
        class: e.className,
        bg: getComputedStyle(e).backgroundImage,
      }))
      .slice(0, 20),
  })),
);
await writeFile("mirror/rendered-home.html", await page.content());
await page.setViewportSize({ width: 390, height: 844 });
await page.screenshot({
  path: "mirror/screenshots/production-mobile.png",
  fullPage: true,
});
await browser.close();
