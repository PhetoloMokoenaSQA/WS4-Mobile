import { $, $$, browser } from '@wdio/globals';
import BasePage from './base.page.js';

class ShopPage extends BasePage {
  get productNames() { return $$('.item-name'); }
  get basket() { return $('app-basket'); }

  async search(term: string) {
    await this.open(`/#/search?q=${encodeURIComponent(term)}`);
    await $('app-search-result').waitForDisplayed();
  }

  async openBasketAs(token: string, bid: number) {
    await this.open('/');
    await browser.execute((t: string, b: number) => {
      localStorage.setItem('token', t);
      sessionStorage.setItem('bid', String(b));
      document.cookie = `token=${t}`;
    }, token, bid);
    await browser.refresh();
    await this.open('/#/basket');
  }
}

export default new ShopPage();
