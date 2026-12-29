import {test, expect} from '@playwright/test';

test("Ordering a product from the shop", async({page})=>{
    await page.goto("https://role-test-shop.makewebsite.tech");
    await page.locator("//a[text()='Shop now']").click();
    await page.locator("//button[@aria-label='Add Summer Beach Shirt for Men to cart']").click();
    await page.locator("//button[text()='20']").click();
    await page.locator("//a[text()='Checkout']").click();
    await page.locator("//input[@autocomplete='name']").fill("Ahmed Shorif");
    await page.locator("//input[@autocomplete='tel']").fill("01856335589");
    await page.locator("//input[@autocomplete='street-address']").fill("Uttara, Dhaka");
    await page.locator("//button//span[text()='Place order']").click();
    await expect(page.getByText('Thank you!')).toBeVisible();
})



