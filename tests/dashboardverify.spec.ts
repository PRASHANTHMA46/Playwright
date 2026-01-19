import { test, expect } from "../fixtures/testFixtures";

test.describe("Dashboard Verification", () => {
  test("Verify Dashboard Page", async ({ loginPage }) => {
    const dashboardPage = await loginPage.login();

    // Wait for the dashboard element to be visible
    await dashboardPage.locator("app-shop").waitFor();

    // Verify the page title
    await expect(dashboardPage).toHaveTitle("ProtoCommerce");

    // Additional verifications can be added here, such as checking for specific elements
    // For example, verify if certain dashboard components are present
    await expect(dashboardPage.locator("app-shop")).toBeVisible();
  });
});