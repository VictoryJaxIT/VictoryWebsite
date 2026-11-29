/**
 * @edit-guide
 * Homepage slideshow interaction regression checks. Provider playback is stubbed:
 * this verifies lazy iframe loading and fallback URLs, not YouTube availability.
 */
import { chromium, expect } from "@playwright/test";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";

const base = process.env.SITE_URL || "http://127.0.0.1:3000";
const output = process.env.HERO_SCREENSHOT_DIR || "docs/validation/hero";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  ...(process.env.BROWSER_EXECUTABLE
    ? { executablePath: process.env.BROWSER_EXECUTABLE }
    : { channel: "msedge" }),
  headless: true,
});
const page = await browser.newPage({
  viewport: { width: 1440, height: 1000 },
  reducedMotion: "reduce",
});
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
await page.route("https://www.youtube-nocookie.com/**", (route) =>
  route.fulfill({
    contentType: "text/html",
    body: "<html><body>Video provider fixture</body></html>",
  }),
);
try {
  await page.goto(base, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const hero = page.getByRole("region", {
    name: "Welcome and worship at Victory",
  });
  const current = () => hero.getByRole("group", { name: /of 5:/ });
  await expect(
    current().getByRole("link", { name: /Plan Your Visit/ }),
  ).toHaveAttribute("href", "/start#planYourVisit");
  assert.match(await current().getAttribute("aria-label"), /1 of 5/);
  assert.equal(await hero.locator("iframe").count(), 0);
  assert.equal(
    await hero.getByRole("button", { name: "Resume slideshow" }).isDisabled(),
    true,
  );
  await page.screenshot({ path: output + "/welcome-desktop.png" });
  await hero.getByRole("button", { name: "Next slide", exact: true }).click();
  await expect(current()).toContainText("8:00am & 10:30am");
  assert.equal(
    await hero
      .getByRole("link", { name: /Plan your visit/ })
      .getAttribute("href"),
    "/start#planYourVisit",
  );
  await page.screenshot({ path: output + "/times-desktop.png" });
  await page.keyboard.press("ArrowRight");
  await expect(current()).toHaveAttribute("aria-label", /3 of 5/);
  assert.equal(await hero.locator("iframe").count(), 0);
  await page.screenshot({ path: output + "/online-desktop.png" });
  await hero
    .getByRole("button", { name: "Play Victory worship playlist" })
    .click();
  assert.match(
    await hero.locator("iframe").getAttribute("src"),
    /youtube-nocookie\.com\/embed\/videoseries\?list=PLWhbVdxtdjlJ_LuVDNlJVJKvp6P9cWEaH/,
  );
  assert.equal(
    await hero.getByRole("button", { name: "Resume slideshow" }).isDisabled(),
    true,
  );
  await hero.getByRole("button", { name: "Next slide", exact: true }).click();
  assert.equal(
    await hero.locator("iframe").count(),
    0,
    "Leaving the slide stops video playback",
  );
  await expect(current()).toHaveAttribute("aria-label", /4 of 5/);
  await expect(current()).toContainText("Trunk or Treat");
  await expect(
    current().getByRole("link", { name: "View Calendar" }),
  ).toHaveAttribute("href", "/calendar");
  await expect(
    current().getByRole("link", { name: /Event Details/ }),
  ).toHaveAttribute("href", "/trunk-or-treat-2026");
  await page.screenshot({ path: output + "/event-desktop.png" });
  await hero.getByRole("button", { name: "Next slide", exact: true }).click();
  await expect(current()).toContainText("VPK at Victory Preschool");
  await expect(
    current().getByRole("link", { name: /Explore VPK/ }),
  ).toHaveAttribute(
    "href",
    "https://www.victorypreschool.org/4yearoldpreschool/",
  );
  await page.screenshot({ path: output + "/preschool-desktop.png" });
  await page.setViewportSize({ width: 390, height: 844 });
  for (let index = 0; index < 5; index++) {
    await hero
      .getByRole("button", { name: new RegExp(`Show slide ${index + 1}:`) })
      .click();
    assert.ok(
      await page.evaluate(() => document.body.scrollWidth <= innerWidth),
    );
    await page.screenshot({ path: output + `/slide-${index + 1}-mobile.png` });
  }
  await hero.dispatchEvent("touchstart", {
    touches: [{ identifier: 0, clientX: 320 }],
  });
  await hero.dispatchEvent("touchend", {
    changedTouches: [{ identifier: 0, clientX: 70 }],
  });
  assert.match(
    await current().getAttribute("aria-label"),
    /1 of 5/,
    "Swipe advances and wraps",
  );

  // Clock control verifies timer behavior without waiting for multiple real intervals.
  const rotation = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "no-preference",
  });
  rotation.on("pageerror", (error) => errors.push(error.message));
  await rotation.clock.install();
  await rotation.goto(base, { waitUntil: "networkidle" });
  await rotation.getByRole("button", { name: "Pause slideshow" }).waitFor();
  await rotation.clock.fastForward(8100);
  assert.equal(
    await rotation.locator("#home-slide-2").isVisible(),
    true,
    "Slides advance automatically",
  );
  await rotation.getByRole("button", { name: "Pause slideshow" }).click();
  await rotation.mouse.move(0, 0);
  await rotation.locator("button:focus").evaluate((button) => button.blur());
  await rotation.clock.fastForward(16000);
  assert.equal(
    await rotation.locator("#home-slide-2").isVisible(),
    true,
    "Pause persists after focus leaves",
  );
  await rotation.getByRole("button", { name: "Resume slideshow" }).click();
  await rotation.mouse.move(0, 0);
  await rotation.locator("button:focus").evaluate((button) => button.blur());
  await rotation.clock.fastForward(8100);
  assert.equal(
    await rotation.locator("#home-slide-3").isVisible(),
    true,
    "Resume restarts rotation",
  );
  assert.deepEqual(errors, []);
  console.log(
    "PASS: slideshow controls, service times, reduced motion, swipe, lazy video, pause/resume and mobile widths",
  );
} finally {
  await browser.close();
}
