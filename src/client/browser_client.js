/**
 * Browser Client — wraps Nightwatch.createClient() for programmatic browser sessions.
 *
 * Provides a simplified interface to:
 *   1. Create a Nightwatch client with runtime configuration
 *   2. Launch a browser and obtain the `browser` API object
 *   3. Execute arbitrary browser commands (navigateTo, click, assert, …)
 *   4. Close the session and release resources
 *
 * @example
 *   const { createBrowserClient } = require('./browser_client');
 *
 *   const session = await createBrowserClient({ browserName: 'chrome', headless: true });
 *   const browser = await session.launch();
 *   await browser.navigateTo('https://example.com');
 *   await session.close();
 */

const Nightwatch = require('nightwatch');

/**
 * Create a new Nightwatch browser client.
 *
 * @param {Object}  options
 * @param {string}  [options.browserName='chrome']  - Browser to launch (chrome | firefox | edge | safari).
 * @param {boolean} [options.headless=false]         - Run the browser in headless mode.
 * @param {string}  [options.env=null]               - Nightwatch environment name from config.
 * @param {string}  [options.config='./nightwatch.json'] - Path to Nightwatch config file.
 * @param {number}  [options.timeout=null]           - Global command timeout in ms.
 * @param {boolean} [options.silent=true]            - Suppress Nightwatch internal output.
 * @param {boolean} [options.output=true]            - Show test output.
 * @param {boolean} [options.enableGlobalApis=false] - Expose browser/element on global scope.
 * @param {Object}  [options.globals={}]             - Global variables passed to tests.
 * @returns {Promise<BrowserSession>} A session object with launch() and close() methods.
 */
async function createBrowserClient(options = {}) {
  const {
    browserName = 'chrome',
    headless = false,
    env = null,
    config = './nightwatch.json',
    timeout = null,
    silent = true,
    output = true,
    enableGlobalApis = false,
    globals = {}
  } = options;

  const client = Nightwatch.createClient({
    browserName,
    headless,
    env,
    config,
    timeout,
    silent,
    output,
    enable_global_apis: enableGlobalApis,
    globals
  });

  let browser = null;

  return {
    /**
     * Access the underlying Nightwatch client settings.
     * @returns {Object}
     */
    get settings() {
      return client.settings;
    },

    /**
     * Update WebDriver capabilities before launching the browser.
     *
     * @param {Object} capabilities - Capability key/value pairs to merge.
     * @returns {void}
     */
    updateCapabilities(capabilities) {
      client.updateCapabilities(capabilities);
    },

    /**
     * Launch the browser and return the Nightwatch `browser` API.
     *
     * @returns {Promise<NightwatchAPI>} The browser object with all Nightwatch commands.
     */
    async launch() {
      browser = await client.launchBrowser();
      return browser;
    },

    /**
     * End the browser session and clean up resources.
     *
     * @returns {Promise<void>}
     */
    async close() {
      if (browser) {
        await browser.end();
      }
      if (typeof client.cleanup === 'function') {
        await client.cleanup();
      }
      browser = null;
    }
  };
}

module.exports = { createBrowserClient };
