// @ts-check
const { expect } = require('@playwright/test');

/**
 * Page Object for the SauceDemo login page.
 * URL: https://www.saucedemo.com/
 */
class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;

    // Locators — using SauceDemo's stable data-test / id attributes
    this.usernameInput = page.locator('[data-test="username"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.loginButton = page.locator('[data-test="login-button"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.loginLogo = page.locator('.login_logo');
  }

  /**
   * Navigate to the login page using the baseURL from playwright.config.js
   */
  async goto() {
    await this.page.goto('/');
    await expect(this.loginLogo).toBeVisible();
  }

  /**
   * Fill credentials and submit the form.
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /**
   * Get the current error message text (if visible).
   * @returns {Promise<string>}
   */
  async getErrorMessage() {
    return await this.errorMessage.innerText();
  }

  /**
   * Assert that a specific error is displayed.
   * @param {string} expectedText
   */
  async expectErrorToBe(expectedText) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toHaveText(expectedText);
  }
}

module.exports = { LoginPage };