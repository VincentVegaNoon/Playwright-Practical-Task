import { BasePage } from '../core/BasePage';

export class NavbarPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    this.signInLink = page.locator('[data-test="nav-sign-in"]');
    this.cartBadge = page.locator('[data-test="cart-quantity"]');
  }

  async goToLogin() {
    await this.signInLink.click();
  }
  async getCartQuantity() {
    return this.cartBadge.innerText();
  }
}
