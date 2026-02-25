import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";
import { Navbar } from "../pages/NavbarPage";
import { LoginPage } from "../pages/LoginPage";
import { RegisterPage } from "../pages/RegisterPage";
import { testData } from "../data/testData";
import { ProductPage } from "../pages/ProductPage";

test.describe("ToolShop User Journey", () => {
  let homePage;
  let navbar;
  let loginPage;
  let registerPage;
  let productPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    navbar = new Navbar(page);
    loginPage = new LoginPage(page);
    registerPage = new RegisterPage(page);
    productPage = new ProductPage(page);
    await homePage.open();
  });

  test("1. Search for a product", async () => {
    await homePage.searchForProduct(testData.searchQuery);
    const results = await homePage.getVisibleProductNames();

    expect(results.length).toBeGreaterThan(0, "Should find atleast one product");
    expect(results[0]).toContain(testData.searchQuery);
  });

  test("6. New user registration", async () => {
    await navbar.goToLogin();
    await loginPage.goToRegistration();

    await registerPage.registerUser({
      ...testData.newUser,
      email: testData.uniqueEmail,
    });
  });

  test("2. Successful login", async () => {
    await navbar.goToLogin();
    await loginPage.login(testData.uniqueEmail, testData.newUser.password);
  });

  test("4. Add product to shopping cart", async () => {
    await homePage.searchForProduct(testData.productToCart);
    await homePage.openProductDetails(testData.productToCart);
    await productPage.addToCart();
    const cartQuantity = await navbar.getCartQuantity();
    expect(cartQuantity).toBe(testData.expectedCartQuantity);
  });
});
