import { $, browser } from '@wdio/globals';

// Shared helpers that every page uses
export default class BasePage {
  async open(path: string) {
    await browser.url(path);
    await this.closeWelcomeBanner();
  }

  async closeWelcomeBanner() {
    const close = $('button[aria-label="Close Welcome Banner"]');
    try {
      await close.waitForClickable({ timeout: 5000 });
      await close.click();
    } catch {
      // The banner does not always appear, so carry on
    }
  }
}
