import { expect } from '@playwright/test';

export class HomePage {
  constructor(page) {
    this.page = page;
    this.searchInput = page.locator('[data-test="search-query"]');
    this.searchButton = page.locator('[data-test="search-submit"]');
    this.productTitles = page.locator('.card-title');
    this.firstProduct = page.locator('.card-title').first();
  }

  async searchForProduct(productName) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
    await expect(this.firstProduct).toContainText(productName);
  }

  async getVisibleProductNames() {
    return await this.productTitles.allInnerTexts();
  }

  async openProductDetails(productName) {
    const productTitle = await this.page.getByRole('heading', { name: productName, exact: true });
    await productTitle.click();
  }

  async open() {
    await this.page.goto('/');
  }
}
