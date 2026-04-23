// @ts-check
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { USERS } = require('../fixtures/users');
const { PRODUCTS, CHECKOUT_CUSTOMER } = require('../fixtures/products');

test.describe('Checkout — End-to-end purchase flow', () => {
  let loginPage;
  let inventoryPage;
  let cartPage;
  let checkoutPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);

    // Arrange: start each test logged in
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('complete E2E purchase: add product → checkout → confirmation', async () => {
    // Arrange: add a product and open the cart
    await inventoryPage.addProductToCart(PRODUCTS.backpack.addToCartId);
    await inventoryPage.openCart();
    await cartPage.expectLoaded();
    expect(await cartPage.getItemCount()).toBe(1);

    // Act: proceed through the full checkout flow
    await cartPage.proceedToCheckout();
    await checkoutPage.fillCustomerInfo(CHECKOUT_CUSTOMER);
    await checkoutPage.expectOverviewLoaded();
    await checkoutPage.finishOrder();

    // Assert: confirmation screen is displayed correctly
    await checkoutPage.expectOrderComplete();
  });

  test('checkout requires customer info (empty form is rejected)', async () => {
    // Arrange: add product and enter the checkout flow
    await inventoryPage.addProductToCart(PRODUCTS.bikeLight.addToCartId);
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();

    // Act: try to continue without filling any field
    await checkoutPage.continueButton.click();

    // Assert: an error about the first name is shown
    await expect(checkoutPage.errorMessage).toBeVisible();
    await expect(checkoutPage.errorMessage).toContainText('First Name is required');
  });

  test('subtotal matches the sum of individual product prices', async () => {
    // Arrange: add two products of known price
    const expectedSubtotal = PRODUCTS.backpack.price + PRODUCTS.fleeceJacket.price;

    await inventoryPage.addProductToCart(PRODUCTS.backpack.addToCartId);
    await inventoryPage.addProductToCart(PRODUCTS.fleeceJacket.addToCartId);
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.fillCustomerInfo(CHECKOUT_CUSTOMER);
    await checkoutPage.expectOverviewLoaded();

    // Act + Assert: compare the subtotal label against our expected math
    const actualSubtotal = await checkoutPage.getSubtotal();
    expect(actualSubtotal).toBeCloseTo(expectedSubtotal, 2);
  });
});