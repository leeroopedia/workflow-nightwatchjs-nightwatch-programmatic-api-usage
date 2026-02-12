/**
 * Default Nightwatch configuration used by the programmatic API examples.
 *
 * This file is referenced when no custom config path is provided. It defines
 * browser environments, timeouts, and output settings that the programmatic
 * scripts can override at runtime.
 */

module.exports = {
  src_folders: ['tests/e2e'],
  output_folder: 'reports',

  webdriver: {},

  test_settings: {
    default: {
      disable_error_log: false,
      launch_url: 'https://nightwatchjs.org',

      desiredCapabilities: {
        browserName: 'chrome'
      },

      webdriver: {
        start_process: true,
        server_path: ''
      }
    },

    chrome: {
      desiredCapabilities: {
        browserName: 'chrome',
        'goog:chromeOptions': {
          w3c: true,
          args: []
        }
      },

      webdriver: {
        start_process: true,
        server_path: ''
      }
    },

    'chrome.headless': {
      desiredCapabilities: {
        browserName: 'chrome',
        'goog:chromeOptions': {
          w3c: true,
          args: ['--headless=new']
        }
      },

      webdriver: {
        start_process: true,
        server_path: ''
      }
    },

    firefox: {
      desiredCapabilities: {
        browserName: 'firefox',
        'moz:firefoxOptions': {
          args: []
        }
      },

      webdriver: {
        start_process: true,
        server_path: ''
      }
    },

    'firefox.headless': {
      desiredCapabilities: {
        browserName: 'firefox',
        'moz:firefoxOptions': {
          args: ['-headless']
        }
      },

      webdriver: {
        start_process: true,
        server_path: ''
      }
    }
  }
};
