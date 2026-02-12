# Nightwatch.js Programmatic API Usage

> Use Nightwatch as a Node.js library — launch browsers, run tests, and process results from your own code instead of the CLI.

## Overview

### What is this?

Nightwatch.js is normally run from the command line, but it also exposes a programmatic API that lets you control the entire test lifecycle from JavaScript. This project demonstrates how to create browser sessions, execute commands, run full test suites, and handle results — all from within your own Node.js scripts.

### Why use this?

When your test execution needs go beyond `npx nightwatch`, the programmatic API gives you:

- **Runtime configuration** — compute settings (browser, environment, test files) at execution time instead of hard-coding them in config files.
- **CI/CD embedding** — call Nightwatch from a build script, task runner, or orchestration tool and react to results programmatically.
- **Custom orchestration** — chain multiple test runs, conditionally skip suites, or integrate with external services between steps.
- **Result processing** — capture raw results for custom dashboards, Slack notifications, or retry logic without scraping CLI output.

### When to use this?

Choose the programmatic API when:

- You need to run Nightwatch from inside another Node.js process (build tool, Express server, Lambda function, etc.)
- Test configuration must be determined at runtime (feature flags, environment variables, API responses)
- You want programmatic access to results for custom reporting or conditional logic
- You are building a testing platform or meta-runner that orchestrates Nightwatch under the hood

**Example use cases:**

- A CI script that dynamically selects browsers based on the target deployment environment
- A build plugin that runs E2E tests as a post-deploy verification step
- A monitoring service that periodically launches Nightwatch sessions to check site health
- A test dashboard that triggers runs and collects results via an internal API

---

## Quick Start

### Prerequisites

- Node.js 18+
- Chrome or Firefox installed on the host machine

### Installation

```bash
git clone https://github.com/leeroopedia/workflow-nightwatchjs-nightwatch-programmatic-api-usage.git
cd workflow-nightwatchjs-nightwatch-programmatic-api-usage
npm install
```

### Basic Usage

```bash
# Run a single programmatic browser session
node scripts/run_browser_session.js --headless

# Run the E2E test suite programmatically
node scripts/run_test_suite.js --env chrome.headless

# Run tests via the low-level CliRunner
node scripts/run_via_cli_runner.js --headless
```

---

## Project Structure

```
workflow-nightwatchjs-nightwatch-programmatic-api-usage/
├── README.md
├── package.json
├── .gitignore
├── config/
│   ├── nightwatch.conf.js        # Nightwatch configuration (environments, capabilities)
│   └── default.json              # Default runtime parameters for the scripts
├── src/
│   ├── index.js                  # Public re-exports
│   ├── client/
│   │   └── browser_client.js     # Wraps Nightwatch.createClient() and launchBrowser()
│   ├── runner/
│   │   └── test_runner.js        # Wraps Nightwatch.runTests() and CliRunner
│   └── utils/
│       ├── config_loader.js      # Loads and merges JSON config with runtime overrides
│       └── result_processor.js   # Formats test results into a summary object
├── scripts/
│   ├── run_browser_session.js    # Entry point: single browser session
│   ├── run_test_suite.js         # Entry point: run test suites via runTests()
│   └── run_via_cli_runner.js     # Entry point: run tests via CliRunner
├── tests/
│   ├── e2e/
│   │   ├── homepage.js           # Sample E2E test — Nightwatch homepage
│   │   └── search_engine.js      # Sample E2E test — DuckDuckGo
│   └── integration/
│       └── test_client_creation.js  # Smoke test for module imports and utilities
└── examples/
    ├── basic_session.js          # Minimal createClient + launchBrowser example
    ├── run_suite_programmatically.js  # Minimal runTests() example
    ├── ci_pipeline_integration.js     # CI-oriented example with env vars
    └── custom_cli_runner.js           # CliRunner lifecycle example
```

**Why this structure?**

The code is organised by responsibility: `src/client/` handles individual browser sessions, `src/runner/` handles suite execution, and `src/utils/` provides shared helpers. The `scripts/` directory contains ready-to-run entry points, while `examples/` shows self-contained snippets you can copy into your own projects. This separation keeps each concern independently testable and makes it clear where to look for a specific capability.

---

## Configuration

### Config files

| File | Purpose |
|------|---------|
| `config/nightwatch.conf.js` | Standard Nightwatch configuration with browser environments |
| `config/default.json` | Default runtime parameters used by the scripts |

### Key Parameters

| Parameter | Description | Default |
|-----------|-------------|---------|
| `browserName` | Browser to launch (`chrome`, `firefox`, `edge`, `safari`) | `chrome` |
| `headless` | Run browser without a visible window | `true` |
| `timeout` | Global command timeout in milliseconds | `10000` |
| `silent` | Suppress Nightwatch internal logging | `true` |
| `output` | Show test output in the console | `true` |
| `enable_global_apis` | Expose `browser` and `element` on `global` | `false` |

### Runtime overrides

All scripts accept CLI flags that override the config file:

```bash
node scripts/run_browser_session.js --browser firefox --headless --timeout 15000
```

Environment variables work too (see `examples/ci_pipeline_integration.js`):

```bash
BROWSER=firefox HEADLESS=true node examples/ci_pipeline_integration.js
```

---

## Detailed Usage

### Approach 1: Single Browser Session (`createClient`)

Use this when you want direct control over a single browser instance — navigating pages, clicking elements, and reading state without a test framework.

```js
const Nightwatch = require('nightwatch');

const client = Nightwatch.createClient({
  browserName: 'chrome',
  headless: true
});

const browser = await client.launchBrowser();

await browser.navigateTo('https://example.com');
await browser.waitForElementVisible('body', 5000);
const title = await browser.getTitle();

await browser.end();
```

**Entry point:** `node scripts/run_browser_session.js --help`

### Approach 2: Test Suite Execution (`runTests`)

Use this when you have existing Nightwatch test files and want to trigger them from code instead of the CLI.

```js
const Nightwatch = require('nightwatch');

const failed = await Nightwatch.runTests(
  ['tests/e2e/homepage.js'],
  { /* optional settings overrides */ }
);

process.exitCode = failed ? 1 : 0;
```

**Entry point:** `node scripts/run_test_suite.js --help`

### Approach 3: Full CLI Runner (`CliRunner`)

Use this when you need the exact same lifecycle as `npx nightwatch` but want to hook into setup or teardown stages.

```js
const Nightwatch = require('nightwatch');

const runner = Nightwatch.CliRunner({
  config: './config/nightwatch.conf.js',
  env: 'chrome.headless',
  _source: ['tests/e2e']
});

await runner.setupAsync();
await runner.runTests();
```

**Entry point:** `node scripts/run_via_cli_runner.js --help`

---

## Workflow Steps

This project implements the six-step programmatic API workflow:

| Step | What happens | Module |
|------|-------------|--------|
| 1. Import Nightwatch | `require('nightwatch')` loads the module with `createClient`, `runTests`, `CliRunner` | — |
| 2. Configure options | Build an options object with browser name, headless flag, timeouts, etc. | `src/utils/config_loader.js` |
| 3. Create & launch client | `Nightwatch.createClient(opts)` → `client.launchBrowser()` returns the `browser` API | `src/client/browser_client.js` |
| 4. Execute commands | Use `browser.navigateTo()`, `.click()`, `.assert.*` just like in test files | `scripts/run_browser_session.js` |
| 5. Run test suites | `Nightwatch.runTests()` or `CliRunner` execute full test suites from code | `src/runner/test_runner.js` |
| 6. Cleanup & results | `browser.end()` closes the session; results are processed for CI reporting | `src/utils/result_processor.js` |

---

## Development

### Running the smoke tests

```bash
# Requires nightwatch to be installed (npm install)
node tests/integration/test_client_creation.js
```

### Running E2E tests

```bash
# Via the programmatic runner
node scripts/run_test_suite.js --env chrome.headless

# Or directly via npx
npx nightwatch tests/e2e --headless --config config/nightwatch.conf.js
```

---

## References

- [Nightwatch.js Programmatic API Documentation](https://nightwatchjs.org/guide/running-tests/programmatic-api.html)
- [Nightwatch.js API Reference](https://nightwatchjs.org/api)
- [Nightwatch.js GitHub Repository](https://github.com/nightwatchjs/nightwatch)
- [Nightwatch.js Configuration Guide](https://nightwatchjs.org/guide/configuration/overview.html)

---

## License

MIT
