// @ts-check
const { expect } = require('@playwright/test');

/**
 * Page Object for the SauceDemo cart page.
 * URL: https://www.saucedemo.com/cart.html
 */
class CartPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    this.pageTitle = page.locator('[data-test="title"]');
    this.cartItems = page.locator('[data-test="inventory-item"]');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  /**
   * Verify we're on the cart page.
   */
  async expectLoaded() {
    await expect(this.page).toHaveURL(/.*cart\.html/);
    await expect(this.pageTitle).toHaveText('Your Cart');
  }

  /**
   * Count the number of items currently in the cart.
   * @returns {Promise<number>}
   */
  async getItemCount() {
    return await this.cartItems.count();
  }

  /**
   * Return an array of product names currently in the cart.
   * @returns {Promise<string[]>}
   */
  async getItemNames() {
    return await this.page
      .locator('[data-test="inventory-item-name"]')
      .allInnerTexts();
  }

  /**
   * Remove a product from the cart by its removeId.
   * @param {string} removeId - e.g. 'remove-sauce-labs-backpack'
   */
  async removeItem(removeId) {
    await this.page.locator(`[data-test="${removeId}"]`).click();
  }

  /**
   * Proceed to the checkout flow.
   */
  async proceedToCheckout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };