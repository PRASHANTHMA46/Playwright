import { Page } from '@playwright/test';

export class ProductPage {
  constructor(private page: Page) {}

  async getProductHeader(): Promise<string> {
    return await this.page.textContent('h1') ?? '';
  }
}
