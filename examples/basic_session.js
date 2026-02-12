#!/usr/bin/env node
/**
 * Example: Basic programmatic browser session.
 *
 * Shows the minimal code needed to:
 *   1. Create a Nightwatch client
 *   2. Launch a headless Chrome browser
 *   3. Navigate to a URL and read the page title
 *   4. Close the session
 *
 * Run:
 *   node examples/basic_session.js
 */

const Nightwatch = require('nightwatch');

(async function () {
  // Create a headless Chrome client
  const client = Nightwatch.createClient({
    browserName: 'chrome',
    headless: true
  });

  // Launch the browser
  const browser = await client.launchBrowser();

  try {
    // Navigate and interact
    await browser.navigateTo('https://nightwatchjs.org');
    await browser.waitForElementVisible('body', 5000);

    const title = await browser.getTitle();
    console.log('Page title:', title);
  } finally {
    // Always clean up
    await browser.end();
  }
})();
