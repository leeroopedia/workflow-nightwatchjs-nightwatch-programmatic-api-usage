#!/usr/bin/env node
/**
 * Example: Using CliRunner for full lifecycle control.
 *
 * The CliRunner gives you access to every stage that the `npx nightwatch`
 * CLI goes through internally, letting you hook into setup and teardown.
 *
 * Run:
 *   node examples/custom_cli_runner.js
 */

const Nightwatch = require('nightwatch');

(async function () {
  // Build an argv-like object with the same keys the CLI uses
  const argv = {
    config: './config/nightwatch.conf.js',
    env: 'chrome.headless',
    _source: ['tests/e2e']
  };

  const runner = Nightwatch.CliRunner(argv);

  try {
    // Setup reads the config, resolves environments, and prepares settings
    await runner.setupAsync();
    console.log('[CliRunner] Setup complete.');

    // Run the tests — this is equivalent to `npx nightwatch tests/e2e`
    await runner.runTests();
    console.log('[CliRunner] Tests finished.');
  } catch (err) {
    console.error('[CliRunner] Error:', err.message);
    process.exitCode = 1;
  }
})();
