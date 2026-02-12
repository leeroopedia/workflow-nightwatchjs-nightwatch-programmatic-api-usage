#!/usr/bin/env node
/**
 * Integration test — verifies that the programmatic client creation works.
 *
 * This test does NOT launch a real browser; it only checks that the
 * Nightwatch module can be imported and that createClient() returns the
 * expected shape.  Run it as a quick smoke test:
 *
 *   node tests/integration/test_client_creation.js
 */

const assert = require('assert');

function test_nightwatch_import() {
  const Nightwatch = require('nightwatch');

  assert.ok(Nightwatch, 'Nightwatch module should be importable');
  assert.ok(typeof Nightwatch.createClient === 'function', 'createClient should be a function');
  assert.ok(typeof Nightwatch.runTests === 'function', 'runTests should be a function');
  assert.ok(typeof Nightwatch.CliRunner === 'function', 'CliRunner should be a function');
  assert.ok(typeof Nightwatch.cli === 'function', 'cli should be a function');

  console.log('[PASS] Nightwatch module exports are correct.');
}

function test_config_loader() {
  const { loadConfig } = require('../../src/utils/config_loader');

  const config = loadConfig();
  assert.ok(config, 'loadConfig should return an object');
  assert.strictEqual(config.browserName, 'chrome', 'default browserName should be chrome');
  assert.strictEqual(config.headless, true, 'default headless should be true');

  const overridden = loadConfig({ overrides: { browserName: 'firefox', headless: false } });
  assert.strictEqual(overridden.browserName, 'firefox', 'override should apply');
  assert.strictEqual(overridden.headless, false, 'override should apply');

  console.log('[PASS] Config loader works correctly.');
}

function test_result_processor() {
  const { formatResults } = require('../../src/utils/result_processor');

  const passing = formatResults({ passed: 5, failed: 0, errors: 0, skipped: 1 });
  assert.strictEqual(passing.status, 'PASS');
  assert.ok(passing.summary.includes('Passed: 5'));

  const failing = formatResults({ passed: 3, failed: 2, errors: 1, skipped: 0 });
  assert.strictEqual(failing.status, 'FAIL');
  assert.ok(failing.summary.includes('Failed: 2'));

  const withModules = formatResults({
    passed: 1, failed: 0, errors: 0, skipped: 0,
    modules: { 'test_a.js': { passed: 1, failed: 0, errors: 0, skipped: 0, time: '2s' } }
  });
  assert.strictEqual(withModules.details.length, 1);
  assert.strictEqual(withModules.details[0].module, 'test_a.js');

  console.log('[PASS] Result processor works correctly.');
}

// Run all tests
try {
  test_nightwatch_import();
  test_config_loader();
  test_result_processor();
  console.log('\n[SUCCESS] All integration tests passed.');
} catch (err) {
  console.error(`[FAIL] ${err.message}`);
  process.exitCode = 1;
}
