export class ProductPage {
  constructor(page) {
    this.page = page;
    this.btnAddToCart = page.locator('[data-test="add-to-cart"]');
  }

  async addToCart() {
    await this.btnAddToCart.click();
  }
}
