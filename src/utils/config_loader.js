/**
 * Configuration Loader — reads and merges configuration from files and runtime options.
 *
 * Provides a single `loadConfig()` helper that:
 *   1. Reads a JSON config file (e.g. config/default.json)
 *   2. Merges in any runtime overrides passed as a plain object
 *   3. Returns a normalised options object ready for createBrowserClient() or runTestSuite()
 */

const fs = require('fs');
const path = require('path');

/**
 * Load and merge configuration.
 *
 * @param {Object}  opts
 * @param {string}  [opts.configPath] - Path to a JSON config file. Defaults to config/default.json.
 * @param {Object}  [opts.overrides]  - Runtime overrides merged on top of the file config.
 * @returns {Object} Merged configuration object.
 *
 * @example
 *   const config = loadConfig({ overrides: { headless: false, browserName: 'firefox' } });
 */
function loadConfig({ configPath, overrides = {} } = {}) {
  const resolvedPath = configPath
    ? path.resolve(configPath)
    : path.resolve(__dirname, '../../config/default.json');

  let fileConfig = {};
  if (fs.existsSync(resolvedPath)) {
    const raw = fs.readFileSync(resolvedPath, 'utf-8');
    fileConfig = JSON.parse(raw);
  }

  return { ...fileConfig, ...overrides };
}

module.exports = { loadConfig };
