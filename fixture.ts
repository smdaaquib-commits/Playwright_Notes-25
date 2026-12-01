import { test as base, expect } from '@playwright/test'
// or const {test, expect } = require('@playwright/test')

//Test Scope -> this fixture is executed before each test that uses it
type fixtures = {
    loginPage : void
}

const test = base.extend<fixtures>({
loginPage: async({page},use) =>{
      console.log("Login started");

        await page.goto("https://conduit.bondaracademy.com/login");

        await page.getByPlaceholder("Email").fill("pwtest@test.com");

        await page.getByPlaceholder("Password").fill("Welcome2");

        await page.getByRole("button", { name: "Sign in" }).click();

        await use();
        
        console.log("Login finished");

    }
})


// worker scope fixture uses the fixture once for the user and shares it across all tests in the worker

type MyFixtures = {};

type MyWorkerFixtures = {
  loginPage1: void;
};

export const test1 = base.extend<MyFixtures, MyWorkerFixtures>({
  loginPage1: [
    async ({ browser }, use) => {

      // SETUP: Runs once per worker
      console.log("Worker login setup started");

      // Create a browser context and page
      const context = await browser.newContext();
      const page = await context.newPage();

      // Login to Conduit
      await page.goto("https://conduit.bondaracademy.com/login");

      await page.getByPlaceholder("Email").fill("pwtest@test.com");

      await page.getByPlaceholder("Password").fill("Welcome2");

      await page.getByRole("button", { name: "Sign in" }).click();

      // Test execution starts here
      await use();

      // TEARDOWN: Runs once after the worker finishes
      console.log("Worker login setup finished");

      await context.close();
    },
    { scope: "worker" },
    // {auto: true} - > it is used to automatically run the fixture for all tests without explicitly requesting it
  ],
});

export {test, expect}

//A fixture override means changing the behaviour or value of an existing fixture without modifying its original implementation.
