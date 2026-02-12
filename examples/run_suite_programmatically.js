#!/usr/bin/env node
/**
 * Example: Running an entire test suite programmatically.
 *
 * Uses Nightwatch.runTests() to execute test files from JavaScript code,
 * then inspects the result to decide on CI exit codes.
 *
 * Run:
 *   node examples/run_suite_programmatically.js
 */

const Nightwatch = require('nightwatch');

(async function () {
  try {
    const failed = await Nightwatch.runTests({
      _source: ['tests/e2e'],
      env: 'chrome.headless',
      config: './config/nightwatch.conf.js',
      reporter: ['junit']
    });

    if (failed) {
      console.log('Some tests failed — see reports/ for details.');
      process.exitCode = 1;
    } else {
      console.log('All tests passed.');
    }
  } catch (err) {
    console.error('Test run error:', err.message);
    process.exitCode = 1;
  }
})();
