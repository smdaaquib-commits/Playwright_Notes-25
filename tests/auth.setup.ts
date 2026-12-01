
import { test as setup, expect } from "@playwright/test";

setup("Login and save authentication", async ({ page }) => {

  // 1. Open Conduit login page
  await page.goto("https://conduit.bondaracademy.com/login");

  // 2. Enter credentials
  await page.getByPlaceholder("Email")
    .fill("pwtest@test.com");

  await page.getByPlaceholder("Password")
    .fill("Welcome2");

  // 3. Click login
  await page.getByRole("button", { name: "Sign in" }).click();

  // 4. Verify login successful
  await expect(page.getByText("New Article")).toBeVisible();

  // 5. Save authentication state
  await page.context().storageState({
    path: "tests/playwright/.auth/user.json"
  });

  console.log("Authentication state saved!");

});
