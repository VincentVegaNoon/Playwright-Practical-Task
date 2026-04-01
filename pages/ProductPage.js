import { BasePage } from '../core/BasePage';

export class ProductPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    this.btnAddToCart = page.locator('[data-test="add-to-cart"]');
  }

  async addToCart() {
    await this.btnAddToCart.click();
  }
}
