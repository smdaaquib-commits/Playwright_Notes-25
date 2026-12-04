import {test, expect} from '@playwright/test'


/*setInterval(() =>{
    debugger},7000) */ //type this in the console of the DOM, after 7 seconds it will freeze so you can inspect

test("hidden dropdown", async({page}) =>{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

    await page.getByPlaceholder("Username").fill("Admin")
    await page.getByPlaceholder("Password").fill("admin123")
    await page.getByRole("button", {name: "Login"}).click()

    await page.waitForTimeout(3000)

    await page.getByRole("link", {name: "PIM"}).click()
    await page.locator(".oxd-select-text--after").nth(2).click()
    await page.locator(".oxd-select-option").getByText("Finance Manager").click()
})

test("slider", async({page}) =>{
await page.goto("https://www.flipkart.com")
await page.waitForTimeout(3000) 
await page.getByRole("button", {name: "✕"}).click() 
await page.getByPlaceholder("Search for products, brands and more").first().fill("jeans for men")
await page.keyboard.press("Enter")
})