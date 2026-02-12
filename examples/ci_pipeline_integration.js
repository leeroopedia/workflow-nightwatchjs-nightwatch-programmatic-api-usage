#!/usr/bin/env node
/**
 * Example: CI/CD pipeline integration.
 *
 * Demonstrates a realistic CI scenario where:
 *   1. Configuration is determined at runtime (environment variables)
 *   2. Tests are executed programmatically
 *   3. Results are processed for custom reporting
 *   4. Exit code signals pass/fail to the CI system
 *
 * Run:
 *   BROWSER=chrome HEADLESS=true node examples/ci_pipeline_integration.js
 */

const Nightwatch = require('nightwatch');

(async function () {
  // Read configuration from environment variables (common in CI)
  const browserName = process.env.BROWSER || 'chrome';
  const headless = process.env.HEADLESS !== 'false';
  const testSource = process.env.TEST_SOURCE || 'tests/e2e';

  console.log(`[CI] Browser:  ${browserName}`);
  console.log(`[CI] Headless: ${headless}`);
  console.log(`[CI] Source:   ${testSource}`);

  try {
    // Option A: Run a full test suite
    const failed = await Nightwatch.runTests({
      _source: [testSource],
      reporter: ['junit']
    }, {
      // Runtime settings merged into the config
      desiredCapabilities: {
        browserName
      }
    });

    if (failed) {
      console.log('[CI] RESULT: FAIL');
      process.exitCode = 1;
    } else {
      console.log('[CI] RESULT: PASS');
    }
  } catch (err) {
    console.error('[CI] Fatal error:', err.message);
    process.exitCode = 2;
  }
})();
