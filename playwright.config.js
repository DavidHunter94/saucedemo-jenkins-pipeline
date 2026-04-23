// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * Playwright configuration for SauceDemo E2E tests.
 * Optimized for both local development and Jenkins CI/CD execution.
 * @see https://playwright.dev/docs/test-configuration
 */
module.exports = defineConfig({
  testDir: './tests/specs',

  /* Run tests in files in parallel */
  fullyParallel: true,

  /* Fail the build on CI if test.only was left in the source code */
  forbidOnly: !!process.env.CI,

  /* Retry failed tests on CI to reduce flakiness */
  retries: process.env.CI ? 2 : 0,

  /* Single worker on CI for stable, predictable runs */
  workers: process.env.CI ? 1 : undefined,

  /* Global test timeout: 30 seconds per test */
  timeout: 30 * 1000,

  /* Reporters: list for terminal, html for humans, junit for Jenkins */
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
    ['junit', { outputFile: 'test-results/junit-results.xml' }],
  ],

  /* Shared settings for all projects */
  use: {
    /* Base URL — all tests use page.goto('/') */
    baseURL: 'https://www.saucedemo.com',

    /* Capture trace on first retry (helpful for debugging flaky tests) */
    trace: 'on-first-retry',

    /* Take screenshot only when a test fails */
    screenshot: 'only-on-failure',

    /* Record video only when a test fails */
    video: 'retain-on-failure',

    /* Sensible default timeouts */
    actionTimeout: 10 * 1000,
    navigationTimeout: 15 * 1000,
  },

  /* Only Chromium for CI — faster and sufficient for SauceDemo */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});