import { test, expect } from '../core/fixtures';
import { testData } from '../data/testData';

test.describe('ToolShop User Journey', () => {
  test('1. Search for a product', async ({ homePage }) => {
    await homePage.open();
    await homePage.searchForProduct(testData.searchQuery);
    await expect(homePage.firstProduct).toContainText(testData.searchQuery);
  });

  test('6. New user registration', async ({ homePage, navbar, loginPage, registerPage }) => {
    await homePage.open();
    await navbar.goToLogin();
    await loginPage.goToRegistration();

    await registerPage.registerUser({
      ...testData.newUser,
      email: testData.uniqueEmail,
    });
  });

  test('2. Successful login', async ({ homePage, navbar, loginPage }) => {
    await homePage.open();
    await navbar.goToLogin();
    await loginPage.login(testData.uniqueEmail, testData.newUser.password);
  });

  test('4. Add product to shopping cart', async ({ homePage, navbar, productPage }) => {
    await homePage.open();
    await homePage.searchForProduct(testData.productToCart);
    await homePage.openProductDetails(testData.productToCart);
    await productPage.addToCart();
    const cartQuantity = await navbar.getCartQuantity();
    expect(cartQuantity).toBe(testData.expectedCartQuantity);
  });
});
