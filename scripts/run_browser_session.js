#!/usr/bin/env node
/**
 * Run a single programmatic browser session using Nightwatch.createClient().
 *
 * This script demonstrates the core workflow:
 *   1. Import Nightwatch
 *   2. Configure client options
 *   3. Create client and launch browser
 *   4. Execute browser commands
 *   5. Clean up the session
 *
 * Usage:
 *   node scripts/run_browser_session.js
 *   node scripts/run_browser_session.js --url https://example.com
 *   node scripts/run_browser_session.js --browser firefox --headless
 *   node scripts/run_browser_session.js --config ./config/nightwatch.conf.js
 */

const { createBrowserClient } = require('../src/client/browser_client');
const { loadConfig } = require('../src/utils/config_loader');

// ---------------------------------------------------------------------------
// Argument parsing
// ---------------------------------------------------------------------------
function parseArgs() {
  const args = process.argv.slice(2);
  const parsed = {};
  for (let i = 0; i < args.length; i++) {
    switch (args[i]) {
      case '--url':
        parsed.url = args[++i];
        break;
      case '--browser':
        parsed.browserName = args[++i];
        break;
      case '--headless':
        parsed.headless = true;
        break;
      case '--config':
        parsed.configPath = args[++i];
        break;
      case '--timeout':
        parsed.timeout = Number(args[++i]);
        break;
      case '--help':
        console.log(`
Usage: node scripts/run_browser_session.js [options]

Options:
  --url <url>         URL to navigate to (default: https://nightwatchjs.org)
  --browser <name>    Browser name: chrome | firefox | edge | safari (default: chrome)
  --headless          Run browser in headless mode
  --config <path>     Path to Nightwatch config file
  --timeout <ms>      Global timeout in milliseconds
  --help              Show this help message
`);
        process.exit(0);
      default:
        break;
    }
  }
  return parsed;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
async function main() {
  const args = parseArgs();

  // Step 1 & 2: Load configuration and merge with CLI arguments
  const config = loadConfig({ overrides: args });
  const targetUrl = config.url || 'https://nightwatchjs.org';

  console.log(`[INFO] Browser : ${config.browserName || 'chrome'}`);
  console.log(`[INFO] Headless: ${config.headless || false}`);
  console.log(`[INFO] URL     : ${targetUrl}`);

  // Step 3: Create the Nightwatch client and launch the browser
  const session = await createBrowserClient({
    browserName: config.browserName,
    headless: config.headless,
    config: config.configPath || './config/nightwatch.conf.js',
    timeout: config.timeout
  });

  let browser;
  try {
    browser = await session.launch();
    console.log('[INFO] Browser launched successfully.');

    // Step 4: Execute browser commands
    await browser.navigateTo(targetUrl);
    console.log(`[INFO] Navigated to ${targetUrl}`);

    await browser.waitForElementVisible('body', 5000);
    console.log('[INFO] Page body is visible.');

    const title = await browser.getTitle();
    console.log(`[INFO] Page title: "${title}"`);

    console.log('[INFO] Session completed successfully.');
  } catch (err) {
    console.error('[ERROR]', err.message);
    process.exitCode = 1;
  } finally {
    // Step 5: Cleanup
    await session.close();
    console.log('[INFO] Browser session closed.');
  }
}

main();
