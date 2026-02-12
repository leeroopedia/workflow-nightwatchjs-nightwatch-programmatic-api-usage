/**
 * Test Runner — programmatic test suite execution via Nightwatch.runTests() and CliRunner.
 *
 * Two approaches are provided:
 *
 *   1. `runTestSuite()`      – High-level: pass test file paths and settings,
 *                               get back a pass/fail result.
 *   2. `runWithCliRunner()`  – Low-level: mirrors the CLI runner lifecycle,
 *                               giving full control over setup, execution, and teardown.
 *
 * @example
 *   const { runTestSuite } = require('./test_runner');
 *
 *   const failed = await runTestSuite({
 *     source: ['tests/e2e/homepage.js'],
 *     env: 'chrome.headless',
 *     config: './config/nightwatch.conf.js'
 *   });
 *
 *   process.exitCode = failed ? 1 : 0;
 */

const Nightwatch = require('nightwatch');

/**
 * Run one or more test suites using Nightwatch.runTests().
 *
 * @param {Object}          opts
 * @param {string|string[]} [opts.source]    - Test file path(s) or globs.
 * @param {Object}          [opts.settings]  - Nightwatch settings to merge.
 * @param {string}          [opts.env]       - Environment name (e.g. 'chrome.headless').
 * @param {string}          [opts.config]    - Path to Nightwatch config file.
 * @param {string|string[]} [opts.reporter]  - Reporter name(s), default 'junit'.
 * @param {boolean}         [opts.parallel]  - Run tests in parallel workers.
 * @returns {Promise<boolean>} `true` if there were failures, `false` if all passed.
 */
async function runTestSuite(opts = {}) {
  const {
    source,
    settings = {},
    env,
    config,
    reporter = 'junit',
    parallel = false
  } = opts;

  // Build the argv-like object that Nightwatch.runTests() expects.
  const argv = {};

  if (source) {
    argv._source = Array.isArray(source) ? source : [source];
  }
  if (env) {
    argv.env = env;
  }
  if (config) {
    argv.config = config;
  }
  if (reporter) {
    argv.reporter = Array.isArray(reporter) ? reporter : [reporter];
  }
  if (parallel) {
    argv.parallel = true;
  }

  return Nightwatch.runTests(argv, settings);
}

/**
 * Run tests using the low-level CliRunner for maximum control.
 *
 * This mirrors what `bin/runner.js` does internally but lets you hook into
 * each lifecycle stage.
 *
 * @param {Object}   opts
 * @param {string}   [opts.config]   - Config file path.
 * @param {string}   [opts.env]      - Environment name.
 * @param {boolean}  [opts.headless] - Headless mode.
 * @param {string[]} [opts.source]   - Test file paths.
 * @param {Object}   [opts.settings] - Additional settings to merge during setup.
 * @returns {Promise<void>} Resolves when test run completes.
 */
async function runWithCliRunner(opts = {}) {
  const {
    config,
    env,
    headless = false,
    source = [],
    settings = {}
  } = opts;

  const argv = {
    config,
    env,
    headless,
    _source: Array.isArray(source) ? source : [source]
  };

  const runner = Nightwatch.CliRunner(argv);

  await runner.setupAsync(settings);

  return runner.runTests();
}

module.exports = { runTestSuite, runWithCliRunner };
