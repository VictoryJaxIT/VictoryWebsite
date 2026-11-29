/** @edit-guide Exercise the local staff slideshow editor without external accounts or publication. */
import assert from "node:assert/strict";
import { chromium, expect } from "@playwright/test";

const site = process.env.SITE_URL || "http://127.0.0.1:3000";
const browser = await chromium.launch(
  process.env.BROWSER_EXECUTABLE
    ? { executablePath: process.env.BROWSER_EXECUTABLE }
    : {},
);
try {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: 850 },
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(site + "/edit-website");
    await page
      .getByRole("button", { name: "Homepage slideshow", exact: true })
      .click();
    await page.getByLabel("Slide", { exact: true }).selectOption("event");
    const heading = "Victory Church Picnic";
    await page.getByLabel("Heading", { exact: true }).fill(heading);
    await page
      .getByLabel("Change photo")
      .setInputFiles(
        "public/assets/victory/76e4e3178508-297780743_2218018161692521_8479771850967803450_n-1024x768.jpg",
      );
    await expect(page.getByLabel("Photo description")).toBeVisible();
    await page.getByRole("button", { name: "Preview", exact: true }).click();
    await expect(page.getByRole("main").getByRole("alert")).toContainText(
      "photo description",
    );
    await page
      .getByLabel("Photo description")
      .fill("Church gathering outdoors");
    await page.getByLabel("Photo crop").selectOption("top");

    await page.getByRole("button", { name: "View published" }).click();
    await expect(
      page.getByRole("heading", { name: "Trunk or Treat" }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Back to editing" }).click();
    await page.getByRole("button", { name: "Preview", exact: true }).click();
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    const photo = page.getByRole("img", { name: "Church gathering outdoors" });
    await expect(photo).toHaveCSS("object-position", "50% 0%");
    await expect
      .poll(() => photo.evaluate((image) => image.naturalWidth))
      .toBeGreaterThan(0);
    assert.ok(
      await page.evaluate(() => document.body.scrollWidth <= innerWidth),
    );

    await page.getByRole("button", { name: "Publish test slideshow" }).click();
    await expect(page.getByRole("status")).toHaveText(
      "Test slideshow published.",
    );
    const publicPage = await page.context().newPage();
    await publicPage.goto(site);
    await expect(
      publicPage.getByRole("heading", { name: heading }),
    ).toHaveCount(0);
    assert.equal(
      await publicPage.locator('img[src^="data:image/"]').count(),
      0,
    );
    await publicPage.close();
    await page.reload();
    await page
      .getByRole("button", { name: "Homepage slideshow", exact: true })
      .click();
    await page.getByLabel("Slide", { exact: true }).selectOption("event");
    await expect(page.getByLabel("Heading", { exact: true })).toHaveValue(
      heading,
    );
    await page.getByRole("button", { name: "View published" }).click();
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
    await page
      .getByRole("button", { name: "Restore previous version" })
      .click();
    await expect(
      page.getByRole("heading", { name: "Trunk or Treat" }),
    ).toBeVisible();
    await page.goto(site);
    await expect(page.getByRole("heading", { name: heading })).toHaveCount(0);
    assert.deepEqual(errors, []);
    await page.goto(site + "/edit-website");
    await page
      .getByRole("button", { name: "Homepage slideshow", exact: true })
      .click();
    await page.evaluate(() =>
      localStorage.setItem(
        "victory-slideshow-pilot-v1",
        '{"published":{"slides":[]}}',
      ),
    );
    await page.reload();
    await page
      .getByRole("button", { name: "Homepage slideshow", exact: true })
      .click();
    await page.getByLabel("Slide", { exact: true }).selectOption("event");
    await expect(page.getByLabel("Heading", { exact: true })).toHaveValue(
      "Trunk or Treat",
    );
    await context.close();
  }
  console.log(
    "PASS: desktop and mobile staff editing, real photo upload and alt validation, draft isolation, preview, publish, reload and restore.",
  );
} finally {
  await browser.close();
}
