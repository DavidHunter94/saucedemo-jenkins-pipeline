// @ts-check
const { expect } = require('@playwright/test');

/**
 * Page Object for the SauceDemo inventory (products) page.
 * URL: https://www.saucedemo.com/inventory.html
 */
class InventoryPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    this.pageTitle = page.locator('[data-test="title"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.shoppingCartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.shoppingCartLink = page.locator('[data-test="shopping-cart-link"]');
    this.burgerMenuButton = page.locator('#react-burger-menu-btn');
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
  }

  /**
   * Verify we landed on the inventory page after login.
   */
  async expectLoaded() {
    await expect(this.page).toHaveURL(/.*inventory\.html/);
    await expect(this.pageTitle).toHaveText('Products');
  }

  /**
   * Add a product to the cart by its addToCartId.
   * @param {string} addToCartId - e.g. 'add-to-cart-sauce-labs-backpack'
   */
  async addProductToCart(addToCartId) {
    await this.page.locator(`[data-test="${addToCartId}"]`).click();
  }

  /**
   * Get the current number on the cart badge.
   * Returns 0 if the badge is not visible (empty cart).
   * @returns {Promise<number>}
   */
  async getCartItemCount() {
    if (await this.shoppingCartBadge.isVisible()) {
      const text = await this.shoppingCartBadge.innerText();
      return parseInt(text, 10);
    }
    return 0;
  }

  /**
   * Navigate to the cart page by clicking the cart icon.
   */
  async openCart() {
    await this.shoppingCartLink.click();
  }

  /**
   * Sort products using the dropdown.
   * Options: 'az' | 'za' | 'lohi' | 'hilo'
   * @param {'az' | 'za' | 'lohi' | 'hilo'} option
   */
  async sortProducts(option) {
    await this.sortDropdown.selectOption(option);
  }

  /**
   * Return an array of all product prices currently shown, in display order.
   * @returns {Promise<number[]>}
   */
  async getAllPrices() {
    const priceTexts = await this.page
      .locator('[data-test="inventory-item-price"]')
      .allInnerTexts();
    return priceTexts.map((t) => parseFloat(t.replace('$', '')));
  }

  /**
   * Logout via the burger menu.
   */
  async logout() {
    await this.burgerMenuButton.click();
    await this.logoutLink.click();
  }
}

module.exports = { InventoryPage };