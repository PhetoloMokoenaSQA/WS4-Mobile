import { browser } from '@wdio/globals';

export const config: WebdriverIO.Config = {
  runner: 'local',
  specs: ['./test/specs/**/*.ts'],
  maxInstances: 1,

  // 10.0.2.2 is how the Android emulator reaches your computer
  baseUrl: process.env.BASE_URL ?? 'http://10.0.2.2:3000',

  capabilities: [{
    platformName: 'Android',
    browserName: 'Chrome',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': process.env.DEVICE_NAME ?? 'Android Emulator',
  }],

  // Starts Appium for you and lets it download the matching Chrome driver
  services: [['appium', {
    args: { allowInsecure: 'uiautomator2:chromedriver_autodownload' },
  }]],

  // Every test starts logged out
  beforeTest: async () => {
    await browser.url('/');
    await browser.execute(() => { localStorage.clear(); sessionStorage.clear(); });
    await browser.deleteAllCookies();
  },

  framework: 'mocha',
  mochaOpts: { timeout: 120000 },
  reporters: ['spec'],
  waitforTimeout: 15000,
};
