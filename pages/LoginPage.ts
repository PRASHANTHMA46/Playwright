import { Page } from '@playwright/test';
import { Config } from '../utils/Config';
import { SearchResultsPage } from './SearchResultPage';

export class LoginPage {
  constructor(private page: Page) {}

  async login(): Promise<Page> {
  await this.page.getByLabel('Username:').fill(Config.username);
  await this.page.getByLabel('Password:').fill(Config.password);
  await this.page.locator('[name="signin"]').click();
  return this.page;
}
}
