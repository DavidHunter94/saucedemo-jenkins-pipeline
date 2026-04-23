// @ts-check
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { USERS, INVALID_LOGIN_SCENARIOS } = require('../fixtures/users');

test.describe('Login — SauceDemo authentication', () => {
  let loginPage;
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    await loginPage.goto();
  });

  test.describe('Positive scenarios', () => {
    test('standard_user logs in successfully', async () => {
      await loginPage.login(USERS.standard.username, USERS.standard.password);
      await inventoryPage.expectLoaded();
    });

    test('problem_user logs in successfully (known UI issues)', async () => {
      await loginPage.login(USERS.problem.username, USERS.problem.password);
      await inventoryPage.expectLoaded();
    });

    test('performance_glitch_user logs in despite delays', async () => {
      await loginPage.login(
        USERS.performanceGlitch.username,
        USERS.performanceGlitch.password
      );
      await inventoryPage.expectLoaded();
    });
  });

  test.describe('Negative scenarios (data-driven)', () => {
    INVALID_LOGIN_SCENARIOS.forEach((scenario) => {
      test(`rejects login: ${scenario.case}`, async () => {
        await loginPage.login(scenario.username, scenario.password);
        await loginPage.expectErrorToBe(scenario.expectedError);
      });
    });
  });

  test.describe('Session management', () => {
    test('standard_user can log out from the inventory page', async ({ page }) => {
      await loginPage.login(USERS.standard.username, USERS.standard.password);
      await inventoryPage.expectLoaded();
      await inventoryPage.logout();
      await expect(page).toHaveURL('https://www.saucedemo.com/');
      await expect(loginPage.loginButton).toBeVisible();
    });
  });
});