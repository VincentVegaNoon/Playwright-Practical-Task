export class BasePage {
  constructor(page) {
    this.page = page;
  }

  async open() {
    await this.page.goto('/');
  }

  async waitForElement(selector) {
    await this.page.waitForSelector(selector, { state: 'visible' });
  }
}
