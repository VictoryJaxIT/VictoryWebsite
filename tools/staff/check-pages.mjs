/** @edit-guide Exercise page edits, draft persistence and isolation on desktop and mobile. */
import { chromium, expect } from "@playwright/test";
import assert from "node:assert/strict";
const site = process.env.SITE_URL || "http://127.0.0.1:3002";
const browser = await chromium.launch({ channel: "msedge" });
try {
  for (const width of [1440, 390]) {
    const context = await browser.newContext({
      viewport: { width, height: 950 },
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(site + "/edit-website");
    const frame = page.frameLocator('iframe[title="Page preview"]');
    await expect(
      frame.getByRole("heading", { name: "We're so glad you're here!" }),
    ).toBeVisible();
    await expect(
      frame.getByRole("heading", { name: "We're so glad you're here!" }),
    ).toHaveAttribute("data-editor-key", /main/);
    await frame
      .getByRole("heading", { name: "We're so glad you're here!" })
      .click();
    await page
      .getByLabel("Text", { exact: true })
      .fill("Welcome from the page editor");
    await page.getByRole("button", { name: "Preview", exact: true }).click();
    await expect(
      frame.getByRole("heading", { name: "Welcome from the page editor" }),
    ).toBeVisible();
    await page
      .getByRole("button", { name: "Publish test website", exact: true })
      .click();
    await expect(page.getByRole("status")).toContainText(
      "Test website published",
    );
    const publicPage = await context.newPage();
    await publicPage.goto(site);
    await expect(
      publicPage.getByRole("heading", { name: "We're so glad you're here!" }),
    ).toBeVisible();
    await expect(
      publicPage.getByText("Welcome from the page editor"),
    ).toHaveCount(0);
    await publicPage.close();
    await page.reload();
    await expect(
      frame.getByRole("heading", { name: "Welcome from the page editor" }),
    ).toBeVisible();
    await page.getByText("History & backup", { exact: true }).click();
    await page
      .getByRole("button", { name: "Restore previous version", exact: true })
      .click();
    await expect(
      frame.getByRole("heading", { name: "We're so glad you're here!" }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Edit page", exact: true }).click();
    await frame
      .getByRole("img", {
        name: "Victory church members and families volunteering together",
      })
      .click();
    await page
      .getByLabel("Choose photo", { exact: true })
      .setInputFiles(
        "public/assets/victory/76e4e3178508-297780743_2218018161692521_8479771850967803450_n-1024x768.jpg",
      );
    await page
      .getByLabel("Photo description", { exact: true })
      .fill("Editor photo test");
    await expect(
      frame.getByRole("img", { name: "Editor photo test" }),
    ).toBeVisible();
    await page.getByRole("button", { name: "Preview", exact: true }).click();
    await page
      .getByRole("button", { name: "Publish test website", exact: true })
      .click();
    await page.reload();
    await expect(
      frame.getByRole("img", { name: "Editor photo test" }),
    ).toBeVisible();
    await page.getByLabel("Page", { exact: true }).selectOption("/about/");
    await expect(frame.getByRole("main")).toBeVisible();
    assert.ok(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "outer editor overflows",
    );
    assert.deepEqual(errors, []);
    await page.getByRole("button", { name: "Edit page", exact: true }).click();
    await page.getByText("Add a section", { exact: true }).click();
    await page
      .getByRole("button", { name: "New text section", exact: true })
      .click();
    await page
      .getByLabel("Section heading", { exact: true })
      .fill("Test announcement");
    await page
      .getByRole("button", { name: "Save section to draft", exact: true })
      .click();
    await expect(
      frame.getByRole("heading", { name: "Test announcement" }),
    ).toBeVisible();
    await context.close();
  }
  console.log(
    "PASS: page text/photo editing, preview, browser publish/reload/restore, route selection, mobile width, public isolation",
  );
} finally {
  await browser.close();
}
