/**
 * Result Processor — formats and summarises Nightwatch test results.
 *
 * After a test run completes, the result data can be passed through
 * `formatResults()` to produce a human-readable summary suitable for
 * CI logs, Slack notifications, or custom dashboards.
 */

/**
 * Format raw Nightwatch result data into a readable summary.
 *
 * @param {Object}  results
 * @param {number}  [results.passed=0]   - Number of passed assertions.
 * @param {number}  [results.failed=0]   - Number of failed assertions.
 * @param {number}  [results.errors=0]   - Number of runtime errors.
 * @param {number}  [results.skipped=0]  - Number of skipped tests.
 * @param {Object}  [results.modules]    - Per-module breakdown (keyed by test file).
 * @returns {Object} Formatted summary with `status`, `summary`, and `details` fields.
 *
 * @example
 *   const summary = formatResults({ passed: 10, failed: 2, errors: 0, skipped: 1 });
 *   console.log(summary.status);  // 'FAIL'
 *   console.log(summary.summary); // 'Passed: 10 | Failed: 2 | Errors: 0 | Skipped: 1'
 */
function formatResults(results = {}) {
  const passed = results.passed || 0;
  const failed = results.failed || 0;
  const errors = results.errors || 0;
  const skipped = results.skipped || 0;

  const status = (failed > 0 || errors > 0) ? 'FAIL' : 'PASS';
  const summary = `Passed: ${passed} | Failed: ${failed} | Errors: ${errors} | Skipped: ${skipped}`;

  const details = [];
  if (results.modules) {
    for (const [moduleName, moduleData] of Object.entries(results.modules)) {
      details.push({
        module: moduleName,
        passed: moduleData.passed || 0,
        failed: moduleData.failed || 0,
        errors: moduleData.errors || 0,
        skipped: moduleData.skipped || 0,
        time: moduleData.time || '0s'
      });
    }
  }

  return { status, summary, details };
}

module.exports = { formatResults };
