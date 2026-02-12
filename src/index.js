/**
 * Nightwatch Programmatic API Usage - Main entry point.
 *
 * Re-exports the three core modules that compose this workflow:
 *   - client:  Creating and managing individual browser sessions
 *   - runner:  Running complete test suites programmatically
 *   - utils:   Shared helpers for configuration loading and result processing
 */

const { createBrowserClient } = require('./client/browser_client');
const { runTestSuite, runWithCliRunner } = require('./runner/test_runner');
const { loadConfig } = require('./utils/config_loader');
const { formatResults } = require('./utils/result_processor');

module.exports = {
  createBrowserClient,
  runTestSuite,
  runWithCliRunner,
  loadConfig,
  formatResults
};
