// @ts-check
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { CartPage } = require('../pages/CartPage');
const { USERS } = require('../fixtures/users');
const { PRODUCTS } = require('../fixtures/products');

test.describe('Cart — Add and remove products', () => {
  let loginPage;
  let inventoryPage;
  let cartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    // Arrange: start each test logged in as standard_user on inventory page
    await loginPage.goto();
    await loginPage.login(USERS.standard.username, USERS.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('adding a single product updates the cart badge to 1', async () => {
    expect(await inventoryPage.getCartItemCount()).toBe(0);

    await inventoryPage.addProductToCart(PRODUCTS.backpack.addToCartId);

    expect(await inventoryPage.getCartItemCount()).toBe(1);
  });

  test('adding multiple products shows all items in the cart page', async () => {
    const productsToAdd = [PRODUCTS.backpack, PRODUCTS.bikeLight, PRODUCTS.fleeceJacket];

    for (const product of productsToAdd) {
      await inventoryPage.addProductToCart(product.addToCartId);
    }

    expect(await inventoryPage.getCartItemCount()).toBe(productsToAdd.length);

    await inventoryPage.openCart();
    await cartPage.expectLoaded();

    expect(await cartPage.getItemCount()).toBe(productsToAdd.length);

    const cartItemNames = await cartPage.getItemNames();
    for (const product of productsToAdd) {
      expect(cartItemNames).toContain(product.name);
    }
  });

  test('removing a product from the cart updates the list correctly', async () => {
    // Arrange: add 2 products to the cart
    await inventoryPage.addProductToCart(PRODUCTS.backpack.addToCartId);
    await inventoryPage.addProductToCart(PRODUCTS.onesie.addToCartId);
    await inventoryPage.openCart();
    await cartPage.expectLoaded();
    expect(await cartPage.getItemCount()).toBe(2);

    // Act: remove the backpack
    await cartPage.removeItem(PRODUCTS.backpack.removeId);

    // Assert: only the onesie remains
    expect(await cartPage.getItemCount()).toBe(1);
    const remainingItems = await cartPage.getItemNames();
    expect(remainingItems).toEqual([PRODUCTS.onesie.name]);
  });
});