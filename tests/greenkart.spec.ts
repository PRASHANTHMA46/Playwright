import { test, expect } from "@playwright/test";
import { ExcelUtil } from "../utils/ExcelUtils";

test.describe("Greenkart Search Functionality", () => {
  test('Verify search results for "ca"', async ({ page }) => {
    // Read data from Excel
    const searchText = ExcelUtil.getCellData("Login", 2, 1); // bro 
    // Navigate to the Greenkart website
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/");
    // Enter 'ca' in the search input field
    await page.fill('input[type="search"]', searchText);
    // Wait for the search results to load
    await page.waitForTimeout(2000); // Adjust timeout as necessary for results to load
   // Visible products after search
    const products = page.locator(".products .product:visible");
    await expect(products).toHaveCount(1);

    // Add product to cart
    await products.first().locator("text=ADD TO CART").click();

      await expect(
      page
        .locator('.cart-info table tr')
        .filter({ hasText: 'Items' })
        .locator('strong')
    ).toHaveText('1');


  });
});
