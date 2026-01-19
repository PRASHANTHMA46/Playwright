import { Page } from '@playwright/test';
import { ProductPage } from './ProductPage';

export class SearchResultsPage {
  constructor(private page: Page) {}

  async selectProduct(product: string): Promise<ProductPage> {
    await this.page.click(`text=${product}`);
    return new ProductPage(this.page);
  }
}
