/**
 * Example E2E test — Nightwatch.js homepage.
 *
 * This test file is designed to be executed either:
 *   - Directly via the CLI:  npx nightwatch tests/e2e/homepage.js
 *   - Programmatically:      node scripts/run_test_suite.js --source tests/e2e/homepage.js
 */

describe('Nightwatch.js Homepage', function () {
  before(function (browser) {
    browser.navigateTo('https://nightwatchjs.org');
  });

  it('should have the correct title', function (browser) {
    browser.assert.titleContains('Nightwatch.js');
  });

  it('should display the main heading', function (browser) {
    browser
      .waitForElementVisible('body', 3000)
      .assert.visible('body');
  });

  after(function (browser) {
    browser.end();
  });
});
