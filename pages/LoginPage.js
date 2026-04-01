import { BasePage } from '../core/BasePage';

export class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;
    this.linkRegister = page.locator('[data-test="register-link"]');
    this.inputEmail = page.locator('#email');
    this.inputPassword = page.locator('#password');
    this.btnSubmit = page.locator('[data-test="login-submit"]');
    this.pageTitle = page.locator('h1[data-test="page-title"]');
  }

  async goToRegistration() {
    await this.linkRegister.click();
  }
  async login(email, password) {
    await this.inputEmail.fill(email);
    await this.inputPassword.fill(password);
    await this.btnSubmit.click();
  }
}
