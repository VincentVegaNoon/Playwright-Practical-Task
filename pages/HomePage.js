import { BasePage } from '../core/BasePage';

export class HomePage extends BasePage {
  constructor(page) {
    super(page);

    this.searchInput = this.page.locator('[data-test="search-query"]');
    this.searchButton = this.page.locator('[data-test="search-submit"]');
    this.productTitles = this.page.locator('.card-title');
    this.firstProduct = this.page.locator('.card-title').first();
  }

  async searchForProduct(productName) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }

  async getVisibleProductNames() {
    return await this.productTitles.allInnerTexts();
  }

  async openProductDetails(productName) {
    const productTitle = await this.page.getByRole('heading', { name: productName, exact: true });
    await productTitle.click();
  }
  async open() {
    await super.open('/');
  }
}
