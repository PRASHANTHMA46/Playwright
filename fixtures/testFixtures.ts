import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

type MyFixtures = {
  loginPage: LoginPage;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    await page.goto('/loginpagePractise/');
    await use(new LoginPage(page));
  }
});

export { expect } from '@playwright/test';
    