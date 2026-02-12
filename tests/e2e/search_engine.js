/**
 * Example E2E test — search engine interaction.
 *
 * Demonstrates using Nightwatch browser commands programmatically:
 *   navigateTo, waitForElementVisible, setValue, click, assert.
 */

describe('Search Engine Test', function () {
  it('should load DuckDuckGo and verify page', function (browser) {
    browser
      .navigateTo('https://duckduckgo.com')
      .waitForElementVisible('body', 3000)
      .assert.titleContains('DuckDuckGo');
  });

  after(function (browser) {
    browser.end();
  });
});
