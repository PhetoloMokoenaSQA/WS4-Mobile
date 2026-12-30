import { browser, expect } from '@wdio/globals';
import shopPage from '../pageobjects/shop.page.js';
import { createUser, loginByApi, addToBasket } from '../helpers/api.js';

describe('Shop', () => {
  it('finds a product by search', async () => {
    await shopPage.search('apple juice');
    await expect(shopPage.productNames[0]).toHaveText(expect.stringContaining('Apple Juice'));
  });

  it('shows no products for a nonsense search', async () => {
    await shopPage.search('zzzzqqqq');
    await browser.waitUntil(async () => (await shopPage.productNames.length) === 0);
  });

  it('shows an item added to the basket', async () => {
    const user = await createUser();
    const { token, bid } = await loginByApi(user.email, user.password);
    await addToBasket(token, bid, 1);
    await shopPage.openBasketAs(token, bid);
    await expect(shopPage.basket).toHaveText(expect.stringContaining('Apple Juice'));
  });
});
