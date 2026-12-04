
//before this refer playwright.config.ts for setup and storage state configuration
//auth.setup.ts to perform login and save authentication state in the tests/playwright/.auth folder
//storageState is used to save and reuse a browser's authentication state.

import { test, expect } from "@playwright/test";

test.describe("Storage State Tests", () => {
test("Verify dashboard without login", async ({ page }) => {

  // No login code required!

  await page.goto("https://conduit.bondaracademy.com/");

  await expect(page.getByText("conduit").first()).toBeVisible();

  console.log("Dashboard opened successfully");

});

test("Verify article link", async ({ page }) => {

  await page.goto("https://conduit.bondaracademy.com/");

  await expect(page.getByText("Global Feed")).toBeVisible();

});
});
