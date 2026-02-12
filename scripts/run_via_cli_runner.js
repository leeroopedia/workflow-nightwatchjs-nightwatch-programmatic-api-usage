#!/usr/bin/env node
/**
 * Run tests using the low-level CliRunner for maximum lifecycle control.
 *
 * The CliRunner mirrors the full Nightwatch CLI experience (setup, run,
 * teardown) but lets you call each stage from JavaScript, making it useful
 * for custom build systems that need to hook into specific lifecycle events.
 *
 * Usage:
 *   node scripts/run_via_cli_runner.js
 *   node scripts/run_via_cli_runner.js --source tests/e2e/homepage.js --env chrome.headless
 */

const { runWithCliRunner } = require('../src/runner/test_runner');

// ---------------------------------------------------------------------------
// Argument parsing
// ---------------------------------------------------------------------------
function parseArgs() {
  const args = process.argv.slice(2);
  const parsed = { source: [] };
  for (let i = 0; i < args.length; i++) {
    switch (args[i]) {
      case '--source':
        parsed.source.push(args[++i]);
        break;
      case '--env':
        parsed.env = args[++i];
        break;
      case '--config':
        parsed.config = args[++i];
        break;
      case '--headless':
        parsed.headless = true;
        break;
      case '--help':
        console.log(`
Usage: node scripts/run_via_cli_runner.js [options]

Options:
  --source <path>  Test file path (repeatable)
  --env <name>     Nightwatch environment
  --config <path>  Path to Nightwatch config file
  --headless       Run in headless mode
  --help           Show this help message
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

  console.log('[INFO] Running tests via CliRunner...');

  try {
    await runWithCliRunner({
      source: args.source.length > 0 ? args.source : ['tests/e2e'],
      env: args.env,
      config: args.config || './config/nightwatch.conf.js',
      headless: args.headless || false
    });

    console.log('[INFO] CliRunner execution completed.');
  } catch (err) {
    console.error('[ERROR] CliRunner failed:', err.message);
    process.exitCode = 1;
  }
}

main();
