import { BasePage } from '../core/BasePage';

export class RegisterPage extends BasePage {
  constructor(page) {
    super(page);
    this.page = page;

    this.inputFirstName = page.locator('#first_name');
    this.inputLastName = page.locator('#last_name');
    this.inputDob = page.locator('#dob');
    this.inputAddress = page.locator('#street');
    this.inputPostcode = page.locator('#postal_code');
    this.inputCity = page.locator('#city');
    this.inputState = page.locator('#state');
    this.selectCountry = page.locator('#country');
    this.inputPhone = page.locator('#phone');
    this.inputEmail = page.locator('#email');
    this.inputPassword = page.locator('#password');
    this.btnSubmit = page.locator('[data-test="register-submit"]');
  }

  async registerUser(userData) {
    await this.inputFirstName.fill(userData.firstName);
    await this.inputLastName.fill(userData.lastName);
    await this.inputDob.fill(userData.dob);
    await this.inputAddress.fill(userData.address);
    await this.inputPostcode.fill(userData.postcode);
    await this.inputCity.fill(userData.city);
    await this.inputState.fill(userData.state);

    await this.selectCountry.selectOption({ label: userData.country });

    await this.inputPhone.fill(userData.phone);
    await this.inputEmail.fill(userData.email);
    await this.inputPassword.fill(userData.password);

    await this.btnSubmit.click();
  }
}
