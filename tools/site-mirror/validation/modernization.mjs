/** @edit-guide Production regression audit for modern page layouts, images, FAQs, calendar and media. External providers are fixture-only; never submit forms or join meetings. */
import { chromium, firefox, webkit } from "@playwright/test";
import { readFile, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
const base = process.env.SITE_URL || "http://127.0.0.1:3001";
const source = JSON.parse(
  await readFile("content/generated/pages.json", "utf8"),
);
const results = [],
  errors = [],
  cross = [];
const samples = [
  "/about/",
  "/staff/",
  "/contact/",
  "/beliefs/",
  "/sermons/",
  "/calendar/",
  "/trunk-or-treat-2026/",
  "/podcast/continue-to-confess-jesus-as-lord-sermon/",
];
const fixture = async (page) =>
  page.route(/^https:\/\//, (r) =>
    r.fulfill({
      contentType: "text/html",
      body: "<p>External provider fixture</p>",
    }),
  );
const browser = await chromium.launch({ channel: "msedge" });
const context = await browser.newContext({
  permissions: ["clipboard-read", "clipboard-write"],
  reducedMotion: "reduce",
});
const page = await context.newPage();
page.on("pageerror", (e) => errors.push(e.message));
await fixture(page);
try {
  for (const item of source) {
    await page.setViewportSize({ width: 1440, height: 900 });
    const response = await page.goto(base + item.route);
    for (const img of await page.locator("main img:visible").all()) {
      await img.scrollIntoViewIfNeeded();
      await img.evaluate((i) => i.decode()).catch(() => {});
    }
    const desktop = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      h1: document.querySelectorAll("main h1").length,
      broken: [...document.querySelectorAll("main img")]
        .filter((i) => i.getClientRects().length && !i.naturalWidth)
        .map((i) => i.src),
    }));
    if (samples.includes(item.route)) {
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({
        path: path.join(
          os.tmpdir(),
          "modern-" + item.route.replaceAll("/", "_") + ".png",
        ),
        fullPage: true,
      });
    }
    await page.setViewportSize({ width: 390, height: 844 });
    const mobile = await page.evaluate(
      () => document.documentElement.scrollWidth,
    );
    results.push({
      route: item.route,
      status: response.status(),
      desktop,
      mobile,
    });
  }
  await page.goto(base + "/about");
  for (const summary of await page.locator("main summary").all()) {
    await summary.focus();
    await page.keyboard.press("Enter");
  }
  const faqCount = await page.locator("main details").count();
  const faqOpen = await page.locator("main details[open]").count();
  const calendars = [];
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(base + "/calendar");
    const visible = page.locator("main iframe:visible");
    calendars.push({
      width,
      count: await visible.count(),
      agenda: (await visible.first().getAttribute("src")).includes("AGENDA"),
    });
  }
  await page.goto(base + "/podcast/continue-to-confess-jesus-as-lord-sermon");
  await page.locator("audio").evaluate(async (a) => {
    a.muted = true;
    await a.play();
  });
  await page.waitForTimeout(500);
  await page.locator("select").selectOption("1.5");
  const audio = await page.locator("audio").evaluate((a) => {
    const result = {
      playing: !a.paused,
      time: a.currentTime,
      speed: a.playbackRate,
    };
    a.pause();
    a.currentTime = 10;
    return { ...result, seek: a.currentTime };
  });
  await page.getByRole("button", { name: "Copy episode link" }).click();
  const copied = await page
    .getByRole("button", { name: "Link copied" })
    .count();
  for (const [name, engine] of [
    ["Firefox", firefox],
    ["WebKit", webkit],
  ]) {
    const other = await engine.launch();
    try {
      const p = await other.newPage();
      await fixture(p);
      for (const route of samples) {
        await p.setViewportSize({ width: 390, height: 844 });
        await p.goto(base + route);
        cross.push({
          browser: name,
          route,
          overflow: await p.evaluate(
            () => document.documentElement.scrollWidth > 390,
          ),
        });
      }
    } finally {
      await other.close();
    }
  }
  const failures = results.filter(
    (r) =>
      r.status !== 200 ||
      r.desktop.width > 1440 ||
      r.mobile > 390 ||
      r.desktop.h1 !== 1 ||
      r.desktop.broken.length,
  );
  const report = {
    providerNote:
      "External frames stubbed; provider availability, live meetings and form submissions not tested.",
    results,
    errors,
    faqCount,
    faqOpen,
    calendars,
    audio,
    copied,
    cross,
    failures,
  };
  await writeFile(
    "docs/migration/validation/modernization.json",
    JSON.stringify(report, null, 2),
  );
  console.log({
    pages: results.length,
    failures,
    errors,
    faqCount,
    faqOpen,
    calendars,
    audio,
    copied,
    crossBrowserFailures: cross.filter((c) => c.overflow),
  });
  if (
    failures.length ||
    errors.length ||
    cross.some((c) => c.overflow) ||
    !audio.playing ||
    audio.speed !== 1.5 ||
    !copied ||
    faqOpen !== faqCount ||
    calendars.some((c) => c.count !== 1 || c.agenda !== (c.width === 390))
  )
    process.exitCode = 1;
} finally {
  await browser.close();
}
