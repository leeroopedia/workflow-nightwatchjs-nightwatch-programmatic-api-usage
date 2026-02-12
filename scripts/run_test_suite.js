#!/usr/bin/env node
/**
 * Run a Nightwatch test suite programmatically using Nightwatch.runTests().
 *
 * This is the recommended approach when you want to execute existing test
 * files from a custom Node.js script, CI pipeline, or build tool.
 *
 * Usage:
 *   node scripts/run_test_suite.js
 *   node scripts/run_test_suite.js --source tests/e2e/homepage.js
 *   node scripts/run_test_suite.js --env chrome.headless --parallel
 *   node scripts/run_test_suite.js --config ./config/nightwatch.conf.js
 */

const { runTestSuite } = require('../src/runner/test_runner');
const { formatResults } = require('../src/utils/result_processor');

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
      case '--parallel':
        parsed.parallel = true;
        break;
      case '--reporter':
        parsed.reporter = args[++i];
        break;
      case '--help':
        console.log(`
Usage: node scripts/run_test_suite.js [options]

Options:
  --source <path>    Test file or glob (repeatable for multiple files)
  --env <name>       Nightwatch environment (default, chrome, chrome.headless, etc.)
  --config <path>    Path to Nightwatch config file
  --parallel         Run tests in parallel workers
  --reporter <name>  Reporter to use (default: junit)
  --help             Show this help message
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

  const source = args.source.length > 0
    ? args.source
    : ['tests/e2e'];

  console.log('[INFO] Starting test suite execution...');
  console.log(`[INFO] Source   : ${source.join(', ')}`);
  console.log(`[INFO] Env      : ${args.env || 'default'}`);
  console.log(`[INFO] Parallel : ${args.parallel || false}`);

  try {
    const failed = await runTestSuite({
      source,
      env: args.env,
      config: args.config || './config/nightwatch.conf.js',
      parallel: args.parallel,
      reporter: args.reporter
    });

    if (failed) {
      console.log('[WARN] Some tests failed.');
      process.exitCode = 1;
    } else {
      console.log('[INFO] All tests passed.');
    }
  } catch (err) {
    console.error('[ERROR] Test suite execution failed:', err.message);
    process.exitCode = 1;
  }
}

main();
