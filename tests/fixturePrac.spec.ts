import { test, test1, expect } from "../fixture"

test("Dashboard test", async ({ page, loginPage }) => {

    await expect(page.getByText("New Article")).toBeVisible();

    console.log("Dashboard verified");

});

test.describe("Worker Scope Fixture Tests", () => {
test1("Test Case 1 - Verify login", async ({ loginPage1 }) => {
  console.log("Test Case 1 executed");
});

test1("Test Case 2 - Verify home page", async ({ loginPage1}) => {
  console.log("Test Case 2 executed");
});

test1("Test Case 3 - Verify another test", async ({ loginPage1 }) => {
  console.log("Test Case 3 executed");
});
});