// @ts-check
const { expect } = require('@playwright/test');

/**
 * Page Object for the SauceDemo checkout flow.
 * Covers the 3 steps:
 *   - /checkout-step-one.html   → customer info form
 *   - /checkout-step-two.html   → order overview
 *   - /checkout-complete.html   → order confirmation
 */
class CheckoutPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Step One — customer information form
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.errorMessage = page.locator('[data-test="error"]');

    // Step Two — order overview
    this.finishButton = page.locator('[data-test="finish"]');
    this.subtotalLabel = page.locator('[data-test="subtotal-label"]');
    this.taxLabel = page.locator('[data-test="tax-label"]');
    this.totalLabel = page.locator('[data-test="total-label"]');

    // Step Three — confirmation
    this.completeHeader = page.locator('[data-test="complete-header"]');
    this.completeText = page.locator('[data-test="complete-text"]');
    this.backHomeButton = page.locator('[data-test="back-to-products"]');
  }

  /**
   * Fill the customer information form and continue.
   * @param {{ firstName: string, lastName: string, postalCode: string }} customer
   */
  async fillCustomerInfo(customer) {
    await this.firstNameInput.fill(customer.firstName);
    await this.lastNameInput.fill(customer.lastName);
    await this.postalCodeInput.fill(customer.postalCode);
    await this.continueButton.click();
  }

  /**
   * Assert we're on the overview (step two) page.
   */
  async expectOverviewLoaded() {
    await expect(this.page).toHaveURL(/.*checkout-step-two\.html/);
    await expect(this.finishButton).toBeVisible();
  }

  /**
   * Parse the subtotal value from "Item total: $XX.XX".
   * @returns {Promise<number>}
   */
  async getSubtotal() {
    const text = await this.subtotalLabel.innerText();
    return parseFloat(text.replace('Item total: $', ''));
  }

  /**
   * Complete the order by clicking Finish.
   */
  async finishOrder() {
    await this.finishButton.click();
  }

  /**
   * Assert the confirmation screen is displayed with the expected copy.
   */
  async expectOrderComplete() {
    await expect(this.page).toHaveURL(/.*checkout-complete\.html/);
    await expect(this.completeHeader).toHaveText('Thank you for your order!');
    await expect(this.completeText).toContainText('Your order has been dispatched');
  }
}

module.exports = { CheckoutPage };